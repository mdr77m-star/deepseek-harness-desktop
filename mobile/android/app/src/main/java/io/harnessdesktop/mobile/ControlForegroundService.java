package io.harnessdesktop.mobile;

import android.accessibilityservice.AccessibilityService;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.provider.Settings;
import android.webkit.CookieManager;

import androidx.core.app.NotificationCompat;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;

public final class ControlForegroundService extends Service {
    static final String ACTION_START = "io.harnessdesktop.mobile.control.START";
    static final String ACTION_STOP = "io.harnessdesktop.mobile.control.STOP";
    private static final String CHANNEL_ID = "harness_mobile_control";
    private static final int NOTIFICATION_ID = 4401;
    private static final long STATUS_INTERVAL_MS = 5000L;
    private static final Set<String> ALLOWED_URI_SCHEMES = immutableSet("http", "https", "geo", "mailto", "tel");
    private static final Set<String> NON_RETRYABLE_RESULTS = immutableSet(
        "USER_DENIED", "ACCESSIBILITY_REQUIRED", "CACHE_GUIDED_MODE", "CAPTURE_DENIED", "FILE_PICKER_CANCELLED"
    );
    private static volatile ControlForegroundService instance;

    private static Set<String> immutableSet(String... values) {
        return Collections.unmodifiableSet(new HashSet<>(Arrays.asList(values)));
    }

    private final ScheduledExecutorService network = Executors.newSingleThreadScheduledExecutor();
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final AtomicBoolean polling = new AtomicBoolean();
    private volatile ControlCommand current;
    private volatile boolean cancelled;
    private volatile long lastStatusAt;
    private volatile String phase = "ready";
    private volatile String detail = "Waiting for a paired session to send an action";
    private Runnable timeoutTask;

    static void start(Context context) {
        Intent intent = new Intent(context, ControlForegroundService.class).setAction(ACTION_START);
        if (Build.VERSION.SDK_INT >= 26) context.startForegroundService(intent);
        else context.startService(intent);
    }

    static void stop(Context context) {
        Intent intent = new Intent(context, ControlForegroundService.class).setAction(ACTION_STOP);
        try {
            if (Build.VERSION.SDK_INT >= 26) context.startForegroundService(intent);
            else context.startService(intent);
        } catch (RuntimeException ignored) {
            context.stopService(intent);
        }
    }

    static void requestStatusRefresh(Context context) {
        ControlForegroundService service = instance;
        if (service != null) {
            service.lastStatusAt = 0;
            service.network.execute(service::pollOnce);
        }
    }

    static void completeExternal(ControlResult result) {
        ControlForegroundService service = instance;
        if (service != null) service.finish(result, 0);
    }

    static void promoteForCapture(Context context) {
        ControlForegroundService service = instance;
        if (service == null || Build.VERSION.SDK_INT < 29) return;
        int types = ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC;
        if (Build.VERSION.SDK_INT >= 29) types |= ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION;
        service.startForeground(NOTIFICATION_ID, service.notification("Capturing the current screen. You can stop at any time."), types);
    }

    static void demoteAfterCapture() {
        ControlForegroundService service = instance;
        if (service != null) service.startForegroundForDataSync();
    }

    @Override public void onCreate() {
        super.onCreate();
        instance = this;
        createNotificationChannel();
        startForegroundForDataSync();
        network.scheduleWithFixedDelay(this::pollOnce, 0, 850, TimeUnit.MILLISECONDS);
    }

    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        String action = intent == null ? ACTION_START : intent.getAction();
        if (ACTION_STOP.equals(action)) {
            ControlPreferences.setEnabled(this, false);
            cancelCurrent("USER_STOPPED", "Mobile control was stopped immediately by the user. ");
            phase = "stopped";
            detail = "Mobile control is disabled";
            network.execute(() -> {
                postStatus();
                stopForeground(STOP_FOREGROUND_REMOVE);
                stopSelf();
            });
            return START_NOT_STICKY;
        }
        if (!ControlPreferences.isEnabled(this)) {
            stopSelf();
            return START_NOT_STICKY;
        }
        updateNotification("Mobile control is enabled and waiting for actions");
        return START_NOT_STICKY;
    }

    @Override public IBinder onBind(Intent intent) {
        return null;
    }

    @Override public void onTaskRemoved(Intent rootIntent) {
        ControlPreferences.setEnabled(this, false);
        cancelCurrent("APP_EXITED", "The app exited. All pending commands are invalid. ");
        stopSelf();
        super.onTaskRemoved(rootIntent);
    }

    @Override public void onDestroy() {
        if (instance == this) instance = null;
        cancelCurrent("SERVICE_STOPPED", "The foreground control service has stopped. ");
        network.shutdownNow();
        mainHandler.removeCallbacksAndMessages(null);
        HarnessControlAccessibilityService accessibility = HarnessControlAccessibilityService.get();
        if (accessibility != null) accessibility.cancelConfirmation();
        super.onDestroy();
    }

    private void startForegroundForDataSync() {
        Notification value = notification(detail);
        if (Build.VERSION.SDK_INT >= 29) startForeground(NOTIFICATION_ID, value, ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC);
        else startForeground(NOTIFICATION_ID, value);
    }

    private void pollOnce() {
        if (!ControlPreferences.isEnabled(this) || !polling.compareAndSet(false, true)) return;
        try {
            long now = System.currentTimeMillis();
            if (now - lastStatusAt >= STATUS_INTERVAL_MS) {
                postStatus();
                lastStatusAt = now;
            }
            if (current != null) return;
            JSONObject response = request("GET", "/__harness_mobile__/control/poll?protocolVersion=" + ControlCommand.PROTOCOL_VERSION, null, 64 * 1024);
            JSONObject commandValue = response.optJSONObject("command");
            if (commandValue == null) return;
            ControlCommand command = ControlCommand.parse(commandValue);
            if ("stop".equals(command.type)) {
                ControlPreferences.setEnabled(this, false);
                cancelCurrent("DESKTOP_STOP", "The desktop stopped mobile control. ");
                phase = "stopped";
                detail = "Desktop control was stopped immediately";
                postStatus();
                stopSelf();
                return;
            }
            if ("cancel".equals(command.type)) {
                if (current != null && command.payload.optString("commandId").equals(current.id)) cancelCurrent("COMMAND_CANCELLED", "The command was cancelled. ");
                return;
            }
            current = command;
            cancelled = false;
            phase = "executing";
            detail = actionLabel(command.action);
            updateNotification(detail + " · You can stop at any time");
            postStatus();
            timeoutTask = () -> finish(ControlResult.fail(command.id, "TIMEOUT", "The mobile action timed out and was cancelled. "), 0);
            mainHandler.postDelayed(timeoutTask, command.timeoutMs);
            execute(command, 0);
        } catch (Exception error) {
            phase = "connection-error";
            detail = "Control route is temporarily unavailable. Retrying";
        } finally {
            polling.set(false);
        }
    }

    private void execute(ControlCommand command, int attempt) {
        if (cancelled || current != command) return;
        HarnessControlAccessibilityService accessibility = HarnessControlAccessibilityService.get();
        if (command.requiresConfirmation) {
            if (accessibility == null) {
                finish(ControlResult.fail(command.id, "ACCESSIBILITY_REQUIRED", "This sensitive action requires the Harness accessibility service to be enabled first. "), attempt);
                return;
            }
            phase = "waiting-confirmation";
            detail = "Waiting for your confirmation on the phone";
            updateNotification(detail);
            accessibility.confirmSensitive(command.action, allowed -> {
                if (!allowed) finish(ControlResult.fail(command.id, "USER_DENIED", "The user denied this sensitive action. "), command.retryLimit);
                else executeApproved(command, attempt);
            });
            return;
        }
        executeApproved(command, attempt);
    }

    private void executeApproved(ControlCommand command, int attempt) {
        if (cancelled || current != command) return;
        mainHandler.post(() -> {
            try {
                switch (command.action) {
                    case "observe" -> executeObserve(command, attempt);
                    case "tap" -> requireAccessibility(command, attempt, service -> service.tap(
                        (float) command.payload.optDouble("x"),
                        (float) command.payload.optDouble("y"),
                        60,
                        ok -> gestureResult(command, attempt, ok, "Tapped the selected location.")
                    ));
                    case "longPress" -> requireAccessibility(command, attempt, service -> service.tap(
                        (float) command.payload.optDouble("x"),
                        (float) command.payload.optDouble("y"),
                        command.payload.optLong("durationMs", 650),
                        ok -> gestureResult(command, attempt, ok, "Long-pressed the selected location.")
                    ));
                    case "swipe" -> requireAccessibility(command, attempt, service -> service.swipe(
                        (float) command.payload.optDouble("startX"),
                        (float) command.payload.optDouble("startY"),
                        (float) command.payload.optDouble("endX"),
                        (float) command.payload.optDouble("endY"),
                        command.payload.optLong("durationMs", 450),
                        ok -> gestureResult(command, attempt, ok, "Swipe completed.")
                    ));
                    case "back" -> executeGlobal(command, attempt, AccessibilityService.GLOBAL_ACTION_BACK, "Returned to the previous screen. ");
                    case "home" -> executeGlobal(command, attempt, AccessibilityService.GLOBAL_ACTION_HOME, "Returned to the home screen. ");
                    case "recents" -> executeGlobal(command, attempt, AccessibilityService.GLOBAL_ACTION_RECENTS, "Opened recent apps. ");
                    case "textInput" -> requireAccessibility(command, attempt, service -> {
                        boolean ok = service.inputText(command.payload.optString("text", ""));
                        finish(ok ? ControlResult.ok(command.id, "Text was entered into the current non-password input control.", null) : ControlResult.fail(command.id, "TEXT_TARGET_UNAVAILABLE", "No safe, non-password input control was found. "), attempt);
                    });
                    case "openApp" -> openApp(command, attempt);
                    case "openUri" -> openUri(command, attempt);
                    case "openSettings" -> openSettings(command, attempt);
                    case "screenshot" -> startScreenCapture(command);
                    case "fileOpen", "fileCreate" -> startDocumentPicker(command);
                    case "clearCache" -> clearCache(command, attempt);
                    default -> finish(ControlResult.fail(command.id, "UNSUPPORTED_ACTION", "This mobile action is not supported. "), command.retryLimit);
                }
            } catch (Exception error) {
                finish(ControlResult.fail(command.id, "ACTION_FAILED", "Mobile action failed: " + error.getMessage()), attempt);
            }
        });
    }

    private void executeObserve(ControlCommand command, int attempt) throws JSONException {
        HarnessControlAccessibilityService service = HarnessControlAccessibilityService.get();
        if (service == null) {
            finish(ControlResult.fail(command.id, "ACCESSIBILITY_REQUIRED", "Enable the Harness accessibility service first. "), attempt);
            return;
        }
        JSONObject data = service.observe(command.payload.optInt("maxNodes", 80), command.payload.optBoolean("includeText", true));
        finish(ControlResult.ok(command.id, "Read the accessibility-node summary of the current foreground screen.", data), attempt);
    }

    private void executeGlobal(ControlCommand command, int attempt, int action, String message) {
        requireAccessibility(command, attempt, service -> {
            boolean ok = service.global(action);
            finish(ok ? ControlResult.ok(command.id, message, null) : ControlResult.fail(command.id, "GLOBAL_ACTION_FAILED", "The system rejected the global navigation action. "), attempt);
        });
    }

    private void openApp(ControlCommand command, int attempt) {
        String packageName = command.payload.optString("packageName", "");
        if (!packageName.matches("[A-Za-z][A-Za-z0-9_]*(?:\\.[A-Za-z0-9_]+)+")) {
            finish(ControlResult.fail(command.id, "INVALID_PACKAGE", "The target app package name is invalid. "), command.retryLimit);
            return;
        }
        Intent intent = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER).setPackage(packageName).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            startActivity(intent);
            finish(ControlResult.ok(command.id, "Requested that the target app be opened.", new JSONObject().put("packageName", packageName)), attempt);
        } catch (Exception error) {
            finish(ControlResult.fail(command.id, "APP_NOT_FOUND", "The target app could not be found. "), command.retryLimit);
        }
    }

    private void openUri(ControlCommand command, int attempt) {
        Uri uri = Uri.parse(command.payload.optString("uri", ""));
        String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase();
        if (!ALLOWED_URI_SCHEMES.contains(scheme)) {
            finish(ControlResult.fail(command.id, "URI_NOT_ALLOWED", "This link protocol is not on the allowlist. "), command.retryLimit);
            return;
        }
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            finish(ControlResult.ok(command.id, "Asked the system to open the specified link.", null), attempt);
        } catch (Exception error) {
            finish(ControlResult.fail(command.id, "URI_OPEN_FAILED", "No app can handle this link. "), command.retryLimit);
        }
    }

    private void openSettings(ControlCommand command, int attempt) {
        String target = command.payload.optString("target", "settings");
        String packageName = command.payload.optString("packageName", getPackageName());
        Intent intent;
        if ("accessibility".equals(target)) intent = new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS);
        else if ("usageAccess".equals(target)) intent = new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS);
        else if ("notifications".equals(target)) intent = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, packageName);
        else if ("appDetails".equals(target)) intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + packageName));
        else if ("appStorage".equals(target)) intent = new Intent(Settings.ACTION_INTERNAL_STORAGE_SETTINGS, Uri.parse("package:" + packageName));
        else intent = new Intent(Settings.ACTION_SETTINGS);
        try {
            startActivity(intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            finish(ControlResult.ok(command.id, "Opened the system settings page.", null), attempt);
        } catch (Exception error) {
            finish(ControlResult.fail(command.id, "SETTINGS_UNAVAILABLE", "The corresponding system settings page is unavailable. "), command.retryLimit);
        }
    }

    private void startScreenCapture(ControlCommand command) {
        phase = "waiting-capture";
        detail = "Waiting for you to approve screen capture";
        updateNotification(detail);
        Intent intent = new Intent(this, ScreenCaptureActivity.class)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_EXCLUDE_FROM_RECENTS)
            .putExtra("commandId", command.id)
            .putExtra("maxWidth", command.payload.optInt("maxWidth", 720))
            .putExtra("quality", command.payload.optInt("quality", 62));
        try { startActivity(intent); }
        catch (Exception error) { finish(ControlResult.fail(command.id, "CAPTURE_PROMPT_FAILED", "Unable to show the screen-capture approval prompt. "), command.retryLimit); }
    }

    private void startDocumentPicker(ControlCommand command) {
        phase = "waiting-file";
        detail = "Waiting for you to choose a file in the system picker";
        updateNotification(detail);
        Intent intent = new Intent(this, DocumentPickerActivity.class)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_EXCLUDE_FROM_RECENTS)
            .putExtra("commandId", command.id)
            .putExtra("mode", "fileCreate".equals(command.action) ? "create" : "open")
            .putExtra("mimeType", command.payload.optString("mimeType", "*/*"))
            .putExtra("suggestedName", command.payload.optString("suggestedName", "Harness-export"))
            .putExtra("maxBytes", command.payload.optInt("maxBytes", 2 * 1024 * 1024))
            .putExtra("contentBase64", command.payload.optString("contentBase64", ""));
        try { startActivity(intent); }
        catch (Exception error) { finish(ControlResult.fail(command.id, "FILE_PICKER_FAILED", "Unable to open the system file picker. "), command.retryLimit); }
    }

    private void clearCache(ControlCommand command, int attempt) {
        String packageName = command.payload.optString("packageName", "");
        if (!packageName.matches("[A-Za-z][A-Za-z0-9_]*(?:\\.[A-Za-z0-9_]+)+")) {
            finish(ControlResult.fail(command.id, "INVALID_PACKAGE", "The target app package name is invalid. "), command.retryLimit);
            return;
        }
        try {
            Intent intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + packageName)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(intent);
            phase = "guided-cache";
            detail = "Opened storage settings. Looking for “Clear cache”";
            updateNotification(detail);
            mainHandler.postDelayed(() -> {
                HarnessControlAccessibilityService service = HarnessControlAccessibilityService.get();
                if (service != null && service.clickClearCacheButton()) {
                    finish(ControlResult.ok(command.id, "Tapped the system “Clear cache” button. “Clear data” was not touched.", new JSONObject()), attempt);
                } else {
                    finish(ControlResult.fail(command.id, "CACHE_GUIDED_MODE", "The system or ROM did not provide a recognizable “Clear cache” button. The target app settings page remains open; tap it manually. No data was cleared. "), command.retryLimit);
                }
            }, 1500L);
        } catch (Exception error) {
            finish(ControlResult.fail(command.id, "CACHE_SETTINGS_UNAVAILABLE", "Unable to open the target app system settings page. "), command.retryLimit);
        }
    }

    private void requireAccessibility(ControlCommand command, int attempt, java.util.function.Consumer<HarnessControlAccessibilityService> action) {
        HarnessControlAccessibilityService service = HarnessControlAccessibilityService.get();
        if (service == null) finish(ControlResult.fail(command.id, "ACCESSIBILITY_REQUIRED", "Enable the Harness accessibility service first. "), attempt);
        else action.accept(service);
    }

    private void gestureResult(ControlCommand command, int attempt, boolean ok, String message) {
        finish(ok ? ControlResult.ok(command.id, message, null) : ControlResult.fail(command.id, "GESTURE_CANCELLED", "The system cancelled the gesture. "), attempt);
    }

    private synchronized void finish(ControlResult result, int attempt) {
        ControlCommand command = current;
        if (command == null || !command.id.equals(result.id)) return;
        if (!result.ok && attempt < command.retryLimit && !NON_RETRYABLE_RESULTS.contains(result.code)) {
            mainHandler.postDelayed(() -> execute(command, attempt + 1), 350L);
            return;
        }
        if (timeoutTask != null) mainHandler.removeCallbacks(timeoutTask);
        timeoutTask = null;
        current = null;
        phase = result.ok ? "completed" : "failed";
        detail = result.ok ? "Action completed" : result.message;
        updateNotification(detail + " · You can stop at any time");
        network.execute(() -> {
            try { request("POST", "/__harness_mobile__/control/result", result.toJson(), 10 * 1024 * 1024); }
            catch (Exception ignored) {}
            lastStatusAt = 0;
        });
    }

    private synchronized void cancelCurrent(String code, String message) {
        cancelled = true;
        ControlCommand command = current;
        if (command != null) finish(ControlResult.fail(command.id, code, message), command.retryLimit);
        current = null;
        if (timeoutTask != null) mainHandler.removeCallbacks(timeoutTask);
        timeoutTask = null;
    }

    private void postStatus() {
        try {
            JSONArray capabilities = new JSONArray();
            for (String value : new String[]{"nodeSummary", "tap", "longPress", "swipe", "back", "home", "recents", "textInput", "openApp", "openUri", "openSettings", "screenshot", "filePicker", "clearCache"}) capabilities.put(value);
            JSONObject status = new JSONObject()
                .put("protocolVersion", ControlCommand.PROTOCOL_VERSION)
                .put("enabled", ControlPreferences.isEnabled(this))
                .put("ready", ControlPreferences.isEnabled(this) && HarnessControlAccessibilityService.isConnected())
                .put("accessibility", HarnessControlAccessibilityService.isConnected())
                .put("captureActive", "waiting-capture".equals(phase))
                .put("capabilities", capabilities)
                .put("phase", phase)
                .put("detail", detail);
            if (current != null) status.put("currentCommandId", current.id);
            request("POST", "/__harness_mobile__/control/status", status, 128 * 1024);
        } catch (Exception ignored) {}
    }

    private JSONObject request(String method, String path, JSONObject body, int maximumBytes) throws Exception {
        String origin = getSharedPreferences(MainActivity.PREFS, MODE_PRIVATE).getString(MainActivity.SAVED_ORIGIN, "");
        if (!PairingLinkValidator.isSafeHarnessUrl(origin, false) && !origin.contains(PairingProfile.STABLE_HOST)) throw new IllegalStateException("Not connected to the desktop workbench");
        URL url = new URL(origin.replaceAll("/$", "") + path);
        HttpURLConnection connection = (HttpURLConnection) url.openConnection();
        connection.setRequestMethod(method);
        connection.setConnectTimeout(2500);
        connection.setReadTimeout(5000);
        connection.setUseCaches(false);
        connection.setRequestProperty("Accept", "application/json");
        String cookie = CookieManager.getInstance().getCookie(origin);
        if (cookie != null && !cookie.trim().isEmpty()) connection.setRequestProperty("Cookie", cookie);
        if (body != null) {
            byte[] bytes = body.toString().getBytes(StandardCharsets.UTF_8);
            connection.setDoOutput(true);
            connection.setRequestProperty("Content-Type", "application/json; charset=utf-8");
            connection.setFixedLengthStreamingMode(bytes.length);
            try (OutputStream output = connection.getOutputStream()) { output.write(bytes); }
        }
        int status = connection.getResponseCode();
        InputStream input = status >= 400 ? connection.getErrorStream() : connection.getInputStream();
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        if (input != null) {
            try (input) {
                byte[] buffer = new byte[8192];
                int count;
                while ((count = input.read(buffer)) >= 0) {
                    if (output.size() + count > maximumBytes) throw new IllegalStateException("Control response exceeds the size limit");
                    output.write(buffer, 0, count);
                }
            }
        }
        connection.disconnect();
        String text = new String(output.toByteArray(), StandardCharsets.UTF_8);
        if (status < 200 || status >= 300) throw new IllegalStateException("HTTP " + status);
        return text.trim().isEmpty() ? new JSONObject() : new JSONObject(text);
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationChannel channel = new NotificationChannel(CHANNEL_ID, "Harness mobile control", NotificationManager.IMPORTANCE_LOW);
        channel.setDescription("Shows mobile-control status and provides an immediate stop action");
        getSystemService(NotificationManager.class).createNotificationChannel(channel);
    }

    private Notification notification(String message) {
        PendingIntent settings = PendingIntent.getActivity(this, 0, new Intent(this, ControlSettingsActivity.class), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        PendingIntent stop = PendingIntent.getService(this, 1, new Intent(this, ControlForegroundService.class).setAction(ACTION_STOP), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        return new NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle("Harness mobile control")
            .setContentText(message)
            .setContentIntent(settings)
            .setOngoing(true)
            .setSilent(true)
            .setCategory(NotificationCompat.CATEGORY_SERVICE)
            .addAction(android.R.drawable.ic_media_pause, "Stop now", stop)
            .build();
    }

    private void updateNotification(String message) {
        getSystemService(NotificationManager.class).notify(NOTIFICATION_ID, notification(message));
    }

    private static String actionLabel(String action) {
        return switch (action) {
            case "observe" -> "Observing the current screen";
            case "tap" -> "Tapping";
            case "longPress" -> "Long-pressing";
            case "swipe" -> "Swiping";
            case "textInput" -> "Waiting for text-input confirmation";
            case "screenshot" -> "Waiting for screen-capture approval";
            case "fileOpen", "fileCreate" -> "Waiting for system file selection";
            case "clearCache" -> "Preparing to open app storage settings";
            default -> "Performing a mobile action";
        };
    }
}

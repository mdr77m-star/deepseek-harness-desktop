const test = require('node:test')
const assert = require('node:assert/strict')
const { readFile } = require('node:fs/promises')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const read = relative => readFile(path.join(root, relative), 'utf8')
const CJK = /[\u3400-\u9fff]/u

const USER_VISIBLE_FILES = [
  'renderer/index.html',
  'renderer/app.js',
  'renderer/theme-catalog.js',
  'renderer/theme-integration.js',
  'renderer/browser-sidebar.js',
  'renderer/device-workspace.js',
  'renderer/memory-manager.js',
  'renderer/model-routing-integration.js',
  'renderer/right-workspace-integration.js',
  'renderer/right-workspace.js',
  'renderer/storage-manager.js',
  'renderer/workspace-links-integration.js',
  'renderer/pr-preview-update-integration.js',
  'renderer/pet/index.html',
  'renderer/pet/pet.js',
  'renderer/pet/pet-rig.js',
  'renderer/pet/pet-sprite-rig.js',
  'electron/pet/pet-companion-engine.cjs',
  'mobile/android/app/src/main/res/values/strings.xml',
  'mobile/android/app/src/main/java/io/harnessdesktop/mobile/MainActivity.java',
  'mobile/android/app/src/main/java/io/harnessdesktop/mobile/ControlForegroundService.java',
  'mobile/android/app/src/main/java/io/harnessdesktop/mobile/DocumentPickerActivity.java',
  'mobile/android/app/src/main/java/io/harnessdesktop/mobile/EasyTierClient.java',
  'mobile/android/app/src/main/java/io/harnessdesktop/mobile/HarnessWebProxy.java',
  'mobile/android/app/src/main/java/io/harnessdesktop/mobile/MobileAppUpdateChecker.java',
  'mobile/android/app/src/main/java/io/harnessdesktop/mobile/MobileDocumentViewer.java',
  'mobile/android/app/src/main/java/io/harnessdesktop/mobile/MobileUiAdapter.java',
  'mobile/android/app/src/main/java/io/harnessdesktop/mobile/NativeP2pClient.java',
  'mobile/android/app/src/main/java/io/harnessdesktop/mobile/ScreenCaptureActivity.java',
  'mobile/ios/HarnessMobile/App/ContentView.swift',
  'mobile/ios/HarnessMobile/App/PairingView.swift',
  'mobile/ios/HarnessMobile/App/MobileSessionViewModel.swift',
  'mobile/ios/HarnessMobile/App/QRScannerView.swift',
  'mobile/ios/HarnessMobile/App/StatusBannerView.swift',
  'mobile/ios/HarnessMobile/App/WorkbenchView.swift',
  'mobile/ios/HarnessMobile/Core/PairingStore.swift',
  'mobile/ios/HarnessMobile/Core/RelayTunnelCodec.swift'
]

test('desktop and mobile runtime use one English locale', async () => {
  const [main, home, html, packageText] = await Promise.all([
    read('electron/main.cjs'),
    read('electron/bridge/dsh-home.cjs'),
    read('renderer/index.html'),
    read('package.json')
  ])
  const pkg = JSON.parse(packageText)

  assert.match(main, /const APP_LOCALE = 'en-US'/u)
  assert.match(main, /appendSwitch\('lang', APP_LOCALE\)/u)
  assert.match(main, /appendSwitch\('accept-lang', 'en-US,en;q=0\.9'\)/u)
  assert.match(home, /LANG: 'en_US\.UTF-8'/u)
  assert.match(home, /LANGUAGE: 'en_US:en'/u)
  assert.match(home, /LC_ALL: 'en_US\.UTF-8'/u)
  assert.match(html, /<html lang="en">/u)
  assert.deepEqual(pkg.build?.win?.electronLanguages, ['en-US'])
  assert.doesNotMatch(main, /zh-CN/u)
  assert.doesNotMatch(html, /zh-CN/u)
})

test('user-visible desktop, Android, and iOS surfaces contain no Chinese copy', async () => {
  const results = await Promise.all(USER_VISIBLE_FILES.map(async file => ({
    file,
    content: await read(file)
  })))
  const failures = results
    .filter(({ content }) => CJK.test(content))
    .map(({ file }) => file)

  assert.deepEqual(failures, [], `Chinese copy remains in user-visible files: ${failures.join(', ')}`)
})

test('profit product architect skill is bundled and installed through managed skills', async () => {
  const [skill, service, main] = await Promise.all([
    read('plugins/dsh-desktop-browser-tools/skills/profit-product-architect/SKILL.md'),
    read('electron/bridge/desktop-browser-tools-plugin-service.cjs'),
    read('electron/main.cjs')
  ])

  assert.match(skill, /^---\nname: profit-product-architect\n/u)
  assert.match(skill, /AdMob/u)
  assert.match(skill, /ASO\/discovery strategy/u)
  assert.match(skill, /eCPM\/RPM/u)
  assert.match(skill, /Never promise revenue, downloads, rankings, or guaranteed success/u)
  assert.match(service, /ensureManagedSkills\(/u)
  assert.match(service, /const skills = await ensureManagedSkills/u)
  assert.match(main, /await ensureDesktopBrowserToolsPlugin\(desktopBrowserToolsPluginOptions\(\)\)/u)
})

/* ==========================================================================
   ShareDone v1.0.0 — Official Website Interactive Controller
   Pure Vanilla JS | Zero External Dependencies | AR RTL Default + EN Toggle
   ========================================================================== */

(function () {
  'use strict';

  var THEME_STORAGE_KEY = 'sharedone_site_theme';
  var LANG_STORAGE_KEY = 'sharedone_site_lang';
  var currentLang = 'ar';
  var currentMetaVersion = '1.0.0';

  var DEFAULT_RELEASE_META = {
    version: '1.0.0',
    androidVersionCode: 10003,
    defenderClean: true,
    android: {
      fileName: 'ShareDone_1.0.0.apk',
      minOs: 'Android 5.0 - 15',
      sizeBytes: 2821764,
      sizeLabel: '2.69 MB',
      sha256: 'fb95a53fc887b7aa3fa3d3a53acdbc32d52913a7b0c32e55cd8ccdf3cb9334fd',
      downloadUrl: 'downloads/ShareDone_1.0.0.apk'
    },
    windows: {
      fileName: 'ShareDone_1.0.0_x64.exe',
      minOs: 'Windows 7 SP1 - 11 (x64)',
      sizeBytes: 8303616,
      sizeLabel: '7.92 MB',
      sha256: '0d847ca98fa2c32205d49af9f59693b6a0237429eff4dbbf011175b6f0c3cf66',
      downloadUrl: 'downloads/ShareDone_1.0.0_x64.exe'
    }
  };

  /* ------------------------------------------------------------------------
     English Localization Dictionary (Safe Token Formatter — Zero innerHTML)
     ------------------------------------------------------------------------ */
  var AR_META = {
    title: 'ShareDone — نقل ملفات فوري بين أندرويد وويندوز وآيفون بدون إنترنت',
    description: 'تطبيق ShareDone الرسمي لنقل الصور والفيديوهات والمجلدات والملفات الضخمة مباشرة بين أندرويد وويندوز وآيفون عبر الواي فاي المحلي أو نقطة الاتصال — بدون إنترنت، بدون إعلانات، مع فاحص شبكة مدمج وتحقق SHA-256.'
  };

  var EN_META = {
    title: 'ShareDone — Instant Offline File Transfer for Android, Windows & iPhone',
    description: 'Official ShareDone app for transferring original-quality photos, videos, full folders, and large files directly across Android, Windows, and iPhone over local Wi-Fi or Hotspot — no internet, no ads, built-in Network Doctor and SHA-256 verification.'
  };

  var EN_COPY = {
    'skip': 'Skip to main content',
    'brand.sub': 'Offline file transfer',
    'brand.homeAria': 'ShareDone — Home',
    'nav.aria': 'Primary navigation',
    'nav.drawerAria': 'Mobile menu',
    'nav.features': 'Features',
    'nav.showcase': 'Screens',
    'nav.how': 'How to Use',
    'nav.security': 'Security',
    'nav.download': 'Download',
    'nav.trouble': 'Troubleshooting',
    'nav.faq': 'FAQ',
    'nav.downloadBtn': 'Download',

    'cta.android': 'Download for Android [[latin:APK]]',
    'cta.windows': 'Download for Windows [[latin:EXE]]',

    'hero.eyebrow': 'Direct local transfer over Wi-Fi & Hotspot',
    'hero.title': 'Instant file transfer across [[accent:Android, Windows & iPhone]] — offline',
    'hero.subtitle': 'Send original-quality photos, videos, full folders, and large files directly between your devices on the same Wi-Fi or via Hotspot — with verified connection status, a built-in Network Doctor, and zero internet, accounts, or ads.',
    'hero.badgesAria': 'Release summary',
    'hero.badgeVersion': 'Version',
    'hero.badgeOffline': 'Offline — no internet used',
    'hero.badgeFree': 'Free & ad-free',
    'hero.zoomDesktop': 'Zoom desktop preview',
    'hero.zoomIphone': 'Zoom iPhone preview',
    'hero.zoomHint': 'Real app captures — click any screen to zoom',

    'pillars.aria': 'ShareDone core pillars',
    'pillars.1.title': 'Truthful status & parallel transfer',
    'pillars.1.desc': 'Live reachability checks before every send, parallel lanes with receiver-confirmed delivery counts, and automatic resume.',
    'pillars.2.title': 'Works locally without internet',
    'pillars.2.desc': 'Direct transfer over local Wi-Fi or a phone/PC hotspot — works smoothly even when completely offline.',
    'pillars.3.title': 'Secure pairing & [[latin:SHA-256]]',
    'pillars.3.desc': 'Auto-refreshing one-time pairing token, 4-digit [[latin:PIN]] approval, and on-the-fly chunk integrity verification.',
    'pillars.4.title': 'Android, Windows & iPhone',
    'pillars.4.desc': 'Native Android app, portable Windows executable, and an instant two-[[latin:QR]] Safari client for iPhone & iPad with zero install.',

    'features.eyebrow': 'Built for daily reliability',
    'features.title': 'Real local-network speed without guesswork',
    'features.lead': '[[latin:ShareDone]] moves large files and complete folders across Android, Windows, and iPhone reliably, with a built-in Network Doctor that detects blockers before you send.',
    'features.1.title': 'Parallel transfers, on-the-fly verification & auto-resume',
    'features.1.desc': 'Adaptive parallel lanes transfer files directly while verifying [[latin:SHA-256]] per chunk with zero extra full-file disk passes, automatically resuming if Wi-Fi drops and reporting exact confirmed arrival counts.',
    'features.1.c1': 'Parallel lanes',
    'features.1.c2': 'Auto-resume',
    'features.1.c3': 'Live remaining ETA',
    'features.2.title': 'Full folders & files larger than [[num:4 GB]]',
    'features.2.desc': 'Send project folders and hundreds of photos while preserving nested directories and original quality. Photos and videos received on Android appear straight in your Gallery.',
    'features.2.c1': 'Folder tree preserved',
    'features.2.c3': 'Instant Gallery save',
    'features.3.title': 'iPhone & iPad on one screen with two [[latin:QR]] codes',
    'features.3.desc': 'One screen displays both the Hotspot Wi-Fi [[latin:QR]] and the [[latin:ShareDone]] web [[latin:QR]] together with zero taps between steps — opens in [[latin:Safari]] with Save to Photos and batch [[latin:ZIP]] download.',
    'features.3.c1': 'One-screen 2-[[latin:QR]]',
    'features.3.c2': 'Save to Photos',
    'features.3.c3': 'Zero app install',
    'features.4.title': 'Background receiving & built-in Network Doctor',
    'features.4.desc': 'Paired Android phones receive files from your PC even on the Home screen or in the background with live notifications, while Network Doctor flags active [[latin:VPN]] or Firewall blocks with one-tap fixes.',
    'features.4.c1': 'Background receiving',
    'features.4.c2': '[[latin:VPN]] & Network Doctor',
    'features.4.c3': 'Built-in Speed Test',
    'features.5.title': 'Share the app offline over Bluetooth',
    'features.5.desc': 'When a nearby friend does not have [[latin:ShareDone]] installed and there is no internet, tap Share App to send the official [[latin:APK]] straight over Bluetooth or a local link.',
    'features.5.c1': 'Share app',
    'features.5.c2': 'Send via Bluetooth',
    'features.6.title': 'Zero tracking · Zero ads · Zero cloud',
    'features.6.desc': 'No accounts, no sign-in, no analytics, and no ads. Every file and text message travels strictly inside your local Wi-Fi or private hotspot.',
    'features.6.c1': 'Ad-free',
    'features.6.c2': 'No accounts',
    'features.6.c3': 'Local-only traffic',

    'showcase.eyebrow': 'High-DPI real captures',
    'showcase.title': 'Real screens from [[latin:ShareDone]]',
    'showcase.lead': 'Explore the Windows desktop UI with Network Doctor, the one-screen two-[[latin:QR]] iPhone pairing modal, the Safari iPhone client, and Settings with Speed Test & Diagnostic Report in both Dark and Light modes.',
    'showcase.tabsAria': 'Application interface categories',
    'showcase.tabDesktop': 'Desktop (Windows)',
    'showcase.tabIphone': 'iPhone (No App)',
    'showcase.tabSettings': 'Pairing & Diagnostics',
    'showcase.zoomBtn': 'Zoom screenshot',
    'showcase.zoomHint': 'Click screen to zoom',

    'showcase.d.tag': 'Desktop UI — Windows',
    'showcase.d.title': 'Live Network Doctor, truthful Ready state & drag-and-drop',
    'showcase.d.desc': 'The host screen displays real verified connection status, flags any blocking [[latin:VPN]] or Firewall rule with a one-click Re-check action, and lets you drop files, folders, or quick text onto paired devices.',
    'showcase.d.b1': 'Real connection state — never shows Connected or Sent without live confirmation.',
    'showcase.d.b2': 'Built-in Network Doctor card detects [[latin:VPN]] and Firewall issues before transfer.',
    'showcase.d.b3': 'Full Dark and Light Kinetic Lime themes plus Arabic and English localization.',
    'showcase.d.variantAria': 'Switch desktop screen theme',

    'showcase.i.tag': 'iPhone & iPad Safari — Zero Install',
    'showcase.i.title': 'Original-quality upload & one-tap Save to Photos',
    'showcase.i.desc': 'iPhone and iPad open the local [[latin:ShareDone]] interface directly in [[latin:Safari]] over Hotspot or Same Wi-Fi — no App Store and no internet required.',
    'showcase.i.b1': 'Direct actions for Photos & Video, Files, and Send Text with original-quality guidance.',
    'showcase.i.b2': 'One-tap Save to Photos for received media plus Download All ([[latin:ZIP]]) for batches.',
    'showcase.i.b3': 'Live session status pill clearly reports disconnection or expired pairing tokens.',
    'showcase.i.variantAria': 'Switch iPhone screen theme',

    'showcase.s.tag': 'Pairing, Speed Test & Diagnostics',
    'showcase.s.title': 'Two-[[latin:QR]] iPhone pairing, Speed Test & Diagnostic Report',
    'showcase.s.desc': 'One screen displays numbered [[latin:QR]] codes with SSID, password, and [[latin:5 GHz]] band info, while Settings includes the built-in Speed Test, token-free Diagnostic Report export, and one-click Windows Firewall setup.',
    'showcase.s.b1': 'Two numbered [[latin:QR]] codes together: ① Join Wi-Fi and ② Open [[latin:ShareDone]], with auto-refreshing tokens.',
    'showcase.s.b2': 'Diagnostics & Speed panel measures real link speed and exports a clean diagnostic report.',
    'showcase.s.b3': 'Automatic Windows hotspot mode and one-click Firewall allow for Private and Public networks.',
    'showcase.s.variantAria': 'Choose pairing or settings capture',
    'showcase.s.v1': 'iPhone 2-[[latin:QR]]',
    'showcase.s.v2': 'Settings & Speed',
    'showcase.s.v3': 'iPhone Settings',

    'common.darkMode': 'Dark Mode',
    'common.lightMode': 'Light Mode',
    'common.copy': 'Copy',
    'common.whatsapp': 'Contact on WhatsApp',

    'guide.eyebrow': 'Quick start guide',
    'guide.title': 'How to use ShareDone across your devices',
    'guide.lead': 'Choose your device pair to follow three direct steps — over your local Wi-Fi or via phone/PC Hotspot with zero internet.',
    'guide.tabsAria': 'Device transfer scenarios',
    'guide.tabAP': 'Android ↔ PC',
    'guide.tabAA': 'Android ↔ Android',
    'guide.tabIP': 'iPhone via Phone or PC Hotspot',
    'guide.tabPP': 'PC ↔ PC',

    'guide.ap.1.t': 'Launch [[latin:ShareDone]] and click Add Device',
    'guide.ap.1.d': 'Open [[code:ShareDone_1.0.0_x64.exe]] on Windows. Network Doctor verifies readiness, starts the PC hotspot automatically when offline, and shows an auto-refreshing [[latin:QR]] code plus a short [[code:XXXX-XXXX]] pairing code.',
    'guide.ap.2.t': 'Scan the [[latin:QR]] or enter [[code:XXXX-XXXX]]',
    'guide.ap.2.d': 'On Android, tap Connect to PC and scan the [[latin:QR]] or enter the 8-character code. Bidirectional authentication completes automatically and both devices join Trusted Devices with automatic IP refresh.',
    'guide.ap.3.t': 'Transfer both ways — even in the background',
    'guide.ap.3.d': 'Drag and drop files or folders on your PC; Android receives them even on the Home screen or in the background with live progress notifications and verified arrival counts.',

    'guide.aa.1.t': 'Tap Receive to open an instant hotspot',
    'guide.aa.1.d': 'On the receiving phone, tap Receive. ShareDone pre-checks Wi-Fi, permissions, and system tethering, then opens a local hotspot immediately and displays the pairing [[latin:QR]] with no router needed.',
    'guide.aa.2.t': 'Tap Send and confirm the system join prompt',
    'guide.aa.2.d': 'On the sending phone, Send opens the camera right away to scan the receiver [[latin:QR]]. When Android displays the [[latin:WifiNetworkSpecifier]] approval dialog, tap Connect to link directly.',
    'guide.aa.3.t': 'Send photos, videos & folders directly',
    'guide.aa.3.d': 'Select photos, videos, apps, or full folders and tap Send. Transfers run over parallel lanes, saving photos and videos straight into your Gallery under [[latin:ShareDone]].',

    'guide.ip.1.t': 'Open iPhone & iPad for the two-[[latin:QR]] screen',
    'guide.ip.1.d': 'On Android or Windows, open iPhone & iPad. [[latin:ShareDone]] starts a hotspot and displays [[strong:one screen with two numbered QR codes]] (plus a Same Wi-Fi toggle if already on one router).',
    'guide.ip.2.t': 'Scan ① to join Wi-Fi, then ② to open [[latin:ShareDone]]',
    'guide.ip.2.d': 'Point the iPhone camera at [[strong:QR ①]] to join the hotspot, then immediately scan [[strong:QR ②]] with zero taps between steps to open [[latin:ShareDone]] in [[latin:Safari]] (SSID and password are also shown for manual entry).',
    'guide.ip.3.t': 'Upload original quality & Save to Photos',
    'guide.ip.3.d': 'Upload photos, videos, and files at full quality from your iPhone, and tap Save to Photos or Download All ([[latin:ZIP]]) for received items.',

    'guide.pp.1.t': 'Run the portable app on both Windows PCs',
    'guide.pp.1.d': 'Launch [[code:ShareDone_1.0.0_x64.exe]] on both computers connected to the same Wi-Fi/[[latin:LAN]], or connect one PC to the other PC hotspot without a router.',
    'guide.pp.2.t': 'Pair via [[code:XXXX-XXXX]] code or nearby radar',
    'guide.pp.2.d': 'Enter the short 8-character pairing code from Add Device → PC, or select the other computer from Nearby Devices and confirm the 4-digit [[latin:PIN]].',
    'guide.pp.3.t': 'Drag and drop large folders',
    'guide.pp.3.d': 'Drop files or full directory trees into [[latin:ShareDone]] for true parallel disk writes on Windows, on-the-fly [[latin:SHA-256]] checks, and automatic resume.',

    'sec.eyebrow': 'Local security architecture',
    'sec.title': 'Strict protection on every local network',
    'sec.lead': 'Even on shared office or campus Wi-Fi, no unauthorized device can view your files or push transfers without your explicit approval.',
    'sec.1.t': 'Auto-refreshing one-time pairing token',
    'sec.1.d': 'Every pairing [[latin:QR]] uses a random [[num:128-bit]] one-time token that automatically rotates before expiry so QR codes left on screen never fail silently.',
    'sec.2.badge': '[[num:4-Digit PIN]] approval',
    'sec.2.t': 'Manual PIN confirmation for new devices',
    'sec.2.d': 'Any untrusted device attempting to connect or send triggers a 4-digit [[latin:PIN]] approval dialog, while all endpoints enforce private-subnet boundaries.',
    'sec.3.badge': 'Session isolation & HMAC radar',
    'sec.3.t': 'Isolated sessions & authenticated IP updates',
    'sec.3.d': 'Each session exposes only the files you explicitly select, and trusted peer [[latin:IP]] updates over nearby radar are authenticated with per-peer [[latin:HMAC]] signatures.',
    'sec.4.t': 'Automatic integrity verification',
    'sec.4.d': '[[latin:ShareDone]] verifies [[latin:SHA-256]] hashes per chunk during transfer and on completion — including after pause and resume — ensuring every file arrives intact.',

    'dl.eyebrow': 'Official direct downloads',
    'dl.title': 'Download [[latin:ShareDone]] Version [[version]]',
    'dl.lead': 'Clean, verified official builds served directly from this site with zero redirects or ads. For iPhone & iPad, no app download is needed — simply scan the two [[latin:QR]] codes from Android or Windows.',
    'dl.android.title': 'Android',
    'dl.android.trust': 'Signed [[latin:RSA-4096]] Release · [[num:Build 10003]]',
    'dl.android.copyAria': 'Copy Android APK SHA-256 checksum',
    'dl.windows.title': 'Windows',
    'dl.windows.trust': 'Single Portable EXE · [[latin:Microsoft Defender]] clean ([[num:0]] threats)',
    'dl.windows.copyAria': 'Copy Windows EXE SHA-256 checksum',
    'dl.specVersion': 'Version',
    'dl.specCompat': 'Compatibility',
    'dl.specSize': 'Size',
    'dl.shaLabel': '[[latin:SHA-256]] Checksum',

    'install.android.title': 'Installing on Android ([[latin:APK]])',
    'install.android.s1': 'Open [[code:ShareDone_1.0.0.apk]] after downloading and enable Allow from this source once if prompted by Android.',
    'install.android.s2': 'Tap [[strong:Install]], then open ShareDone and grant permissions once in the first-launch onboarding screen.',
    'install.android.note': '[[strong:Upgrade note:]] This release installs cleanly over official v[[num:1.0.0]] builds with the same signing key. If you had an older test build, uninstall it once first.',

    'install.windows.title': 'Running on Windows ([[latin:Portable EXE]])',
    'install.windows.s1': 'The Windows build is fully [[latin:Portable]] and runs directly on double-click without an installer — place it on your Desktop or any folder.',
    'install.windows.s2': 'If [[latin:Windows SmartScreen]] appears, click [[strong:More info]] then [[strong:Run anyway]].',
    'install.windows.note': '[[strong:Windows Firewall:]] On first launch or in Settings, click [[strong:Allow Firewall]] to add Private and Public network rules automatically in one approval prompt.',

    'trouble.eyebrow': 'Calm, clear fixes',
    'trouble.title': 'Troubleshooting common network issues',
    'trouble.lead': '[[latin:ShareDone]] includes a built-in Network Doctor that points to the exact cause whenever a connection is blocked. Here are quick solutions for the most common real-device setups.',
    'trouble.vpn.badge': 'Built-in Network Doctor',
    'trouble.vpn.title': 'Pause [[latin:VPN]] temporarily for local transfers',
    'trouble.vpn.desc': '[[latin:VPN]] apps can route local traffic through a remote tunnel and hide nearby devices. [[latin:ShareDone]] binds sockets directly to Wi-Fi and detects active [[latin:VPN]] interfaces on both Android and Windows.',
    'trouble.vpn.l1': 'Pause your [[latin:VPN]] temporarily while transferring, or enable Allow local network ([[latin:LAN]]) access inside your [[latin:VPN]] app.',
    'trouble.vpn.l2': 'Tap Re-check in the Network Doctor card to confirm the warning clears immediately.',
    'trouble.fw.title': 'Windows Firewall',
    'trouble.fw.desc': 'Windows Firewall can silently drop incoming phone connections, especially when a hotspot adapter is marked as a Public network. [[latin:ShareDone]] adds both rules in one single elevation prompt.',
    'trouble.fw.l1': 'Click Allow Firewall on the first-run card or in Settings to permit both Private and Public network profiles.',
    'trouble.fw.l2': 'The rule covers transfer port [[num:TCP 53517]] and nearby discovery radar [[num:UDP 53518]].',
    'trouble.hs.badge': 'Hotspot & Battery',
    'trouble.hs.title': 'Hotspot setup & Samsung battery optimization',
    'trouble.hs.desc': 'ShareDone handles local hotspots automatically on Android and Windows, and guides background battery settings on Samsung and other OEM devices.',
    'trouble.hs.l1': '[[strong:On Android:]] Turn off your phone regular system tethering hotspot before opening the [[latin:ShareDone]] local hotspot.',
    'trouble.hs.l2': '[[strong:On offline Windows:]] ShareDone automatically uses a local hotspot fallback and keeps it awake while pairing is open.',
    'trouble.hs.l3': '[[strong:Samsung battery:]] Add [[latin:ShareDone]] to Never sleeping apps so background transfers from your PC arrive reliably.',
    'trouble.spd.badge': 'Built-in Speed Test',
    'trouble.spd.title': 'Transfer speed & [[num:2.4 GHz]] vs [[num:5 GHz]]',
    'trouble.spd.desc': 'Air transfer speed is physically bounded by your Wi-Fi radio band and distance. Guest or office routers with [[latin:Client Isolation]] may block device-to-device traffic — switch to Hotspot in one tap.',
    'trouble.spd.l1': '[[num:2.4 GHz]] links physically cap around [[num:3–8 MB/s]], while [[num:5 GHz]] paths reach much higher throughput.',
    'trouble.spd.l2': 'Open [[strong:Settings → Speed Test]] to see your active band, PHY link rate, and measured throughput.',
    'trouble.diag.badge': 'Diagnostic Report',
    'trouble.diag.privacy': 'Zero pairing tokens or file contents',
    'trouble.diag.title': 'Still stuck? Export the Diagnostic Report and send it on WhatsApp',
    'trouble.diag.desc': 'The exported report contains only the app version, OS info, Network Doctor checks, and recent technical logs — [[strong:never any pairing tokens, filenames, or file contents]].',
    'trouble.diag.s1': 'Open [[strong:Settings → Diagnostics & Speed → Diagnostic Report]] on Android or Windows.',
    'trouble.diag.s2': 'Save or share the generated report file in one tap.',
    'trouble.diag.s3': 'Send it directly to the developer on WhatsApp with a brief note so we can resolve it quickly.',
    'trouble.diag.actionTitle': 'Send Diagnostic Report on WhatsApp',
    'trouble.diag.actionSub': 'Direct support from developer Dani Haitham Al-Bitar — attach the diagnostic file in chat.',
    'trouble.diag.waAria': 'Send diagnostic report via WhatsApp to +963 997 804 468',

    'faq.eyebrow': 'Clear, direct answers',
    'faq.title': 'Frequently Asked Questions',
    'faq.lead': 'Key answers on offline transfers, iPhone Save to Photos, background receiving, Windows & Android compatibility, and integrity checks.',
    'faq.1.q': 'Does [[latin:ShareDone]] really work completely offline?',
    'faq.1.a': 'Yes. Devices only need to share a local Wi-Fi network (even with no internet on the router) or connect directly via a phone or PC Hotspot — zero mobile or internet data is used.',
    'faq.2.q': 'How do I save photos and videos on iPhone & iPad without installing an app?',
    'faq.2.a': 'Open iPhone & iPad on Android or Windows to show both [[latin:QR]] codes together: scan ① to join the hotspot, then ② to open [[latin:ShareDone]] in [[latin:Safari]]. Tap Save to Photos beside any image/video or Download All ([[latin:ZIP]]).',
    'faq.3.q': 'Which Windows versions are supported?',
    'faq.3.a': 'The portable [[code:ShareDone_1.0.0_x64.exe]] runs on [[latin:Windows 7 SP1]], [[latin:Windows 8.1]], [[latin:Windows 10]], and [[latin:Windows 11]] ([[latin:64-bit]]) with no extra runtime required, verified clean by [[latin:Microsoft Defender]].',
    'faq.4.q': 'Can Android receive files from my PC while in the background?',
    'faq.4.a': 'Yes. While paired with your PC, the active connection service keeps Android reachable on the Home screen or in the background and shows a live notification with sender name and progress. Supports [[latin:Android 5.0]] through [[latin:Android 15]].',
    'faq.5.q': 'What happens if Wi-Fi drops during a large transfer?',
    'faq.5.a': '[[latin:ShareDone]] keeps every received chunk safely on disk. Once the connection returns, it automatically resumes from the exact stopping point and verifies [[latin:SHA-256]] integrity upon completion.',
    'faq.6.q': 'Does the app collect data or upload files to external servers?',
    'faq.6.a': 'Never. All files and text messages travel directly between your devices on the local network. No cloud, no sign-in, no trackers, and no ads.',

    'footer.topAria': 'Back to top',
    'footer.tagline': 'Instant, secure offline file transfer across Android, Windows, and iPhone — over local Wi-Fi or Hotspot, ad-free and cloud-free.',
    'footer.sections': 'Site sections',
    'footer.contactTitle': 'Direct Contact & Support',
    'footer.contactDesc': 'For questions, feedback, or sending a diagnostic report, contact the developer directly on WhatsApp.',
    'footer.waAria': 'Contact via WhatsApp at +963 997 804 468',
    'footer.credit': 'Designed & developed by Dani Haitham Al-Bitar',

    'lightbox.default': 'Zoomed preview',
    'lightbox.closeAria': 'Close preview'
  };

  var arNodeCache = new WeakMap();
  var arAriaCache = new WeakMap();
  var copyResetTimers = new WeakMap();

  function renderRichNodes(targetEl, templateStr) {
    while (targetEl.firstChild) {
      targetEl.removeChild(targetEl.firstChild);
    }

    var tokenRe = /\[\[(accent|strong|latin|num|code):([^\]]+)\]\]|\[\[version\]\]/g;
    var lastIndex = 0;
    var match;

    while ((match = tokenRe.exec(templateStr)) !== null) {
      if (match.index > lastIndex) {
        targetEl.appendChild(document.createTextNode(templateStr.slice(lastIndex, match.index)));
      }

      if (match[0] === '[[version]]') {
        var verBdi = document.createElement('bdi');
        verBdi.setAttribute('dir', 'ltr');
        verBdi.className = 'latin-num';
        verBdi.setAttribute('data-meta', 'version');
        verBdi.textContent = currentMetaVersion;
        targetEl.appendChild(verBdi);
      } else {
        var kind = match[1];
        var val = match[2];
        var node;
        if (kind === 'accent') {
          node = document.createElement('span');
          node.className = 'hero-title__accent';
          node.textContent = val;
        } else if (kind === 'strong') {
          node = document.createElement('strong');
          node.textContent = val;
        } else {
          node = document.createElement('bdi');
          node.setAttribute('dir', 'ltr');
          node.className = kind === 'code' ? 'mono-code' : (kind === 'num' ? 'latin-num' : 'latin-inline');
          node.textContent = val;
        }
        targetEl.appendChild(node);
      }

      lastIndex = tokenRe.lastIndex;
    }

    if (lastIndex < templateStr.length) {
      targetEl.appendChild(document.createTextNode(templateStr.slice(lastIndex)));
    }
  }

  function snapshotArabicElement(el) {
    if (arNodeCache.has(el)) return;
    var frag = document.createDocumentFragment();
    Array.prototype.slice.call(el.childNodes).forEach(function (child) {
      frag.appendChild(child.cloneNode(true));
    });
    arNodeCache.set(el, frag);
  }

  function restoreArabicElement(el) {
    var frag = arNodeCache.get(el);
    if (!frag) return;
    while (el.firstChild) {
      el.removeChild(el.firstChild);
    }
    el.appendChild(frag.cloneNode(true));
  }

  /* ------------------------------------------------------------------------
     1. Language Controller (AR RTL Default <-> EN LTR Toggle)
     ------------------------------------------------------------------------ */
  function readSavedLang() {
    try {
      return window.localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'ar';
    } catch (err) {
      return 'ar';
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (err) {
      // Ignore private-mode storage restrictions cleanly
    }
  }

  function getActiveTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function resetCopyShaButtons() {
    document.querySelectorAll('[data-copy-sha]').forEach(function (btn) {
      var timer = copyResetTimers.get(btn);
      if (timer) {
        window.clearTimeout(timer);
        copyResetTimers.delete(btn);
      }
      btn.classList.remove('is-copied');
      var labelEl = btn.querySelector('[data-copy-label]');
      if (labelEl) {
        labelEl.textContent = currentLang === 'en' ? 'Copy' : 'نسخ';
      }
    });
  }

  function applyLanguage(lang, options) {
    var normalized = lang === 'en' ? 'en' : 'ar';
    var isEn = normalized === 'en';
    var opts = options || {};
    currentLang = normalized;

    // R2-WUI-13: Clear active is-copied timers/state before swapping i18n text
    resetCopyShaButtons();

    document.documentElement.setAttribute('lang', normalized);
    document.documentElement.setAttribute('dir', isEn ? 'ltr' : 'rtl');

    document.title = isEn ? EN_META.title : AR_META.title;
    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', isEn ? EN_META.description : AR_META.description);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      snapshotArabicElement(el);
      if (isEn) {
        if (Object.prototype.hasOwnProperty.call(EN_COPY, key)) {
          renderRichNodes(el, EN_COPY[key]);
        }
      } else {
        restoreArabicElement(el);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (!arAriaCache.has(el)) {
        arAriaCache.set(el, el.getAttribute('aria-label') || '');
      }
      if (isEn) {
        if (Object.prototype.hasOwnProperty.call(EN_COPY, key)) {
          el.setAttribute('aria-label', EN_COPY[key]);
        }
      } else {
        el.setAttribute('aria-label', arAriaCache.get(el));
      }
    });

    document.querySelectorAll('[data-lang-label]').forEach(function (el) {
      el.textContent = isEn ? 'عربي' : 'EN';
    });

    document.querySelectorAll('[data-lang-label-long]').forEach(function (el) {
      el.textContent = isEn ? 'العربية' : 'English';
    });

    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-label', isEn ? 'التبديل إلى العربية' : 'Switch to English');
    });

    // Keep dynamic labels (theme buttons, captions, menu toggle, version) in sync
    applyTheme(getActiveTheme(), { syncScreens: true, announce: false });

    document.querySelectorAll('[data-meta="version"]').forEach(function (el) {
      el.textContent = currentMetaVersion;
    });

    var navToggle = document.getElementById('nav-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (navToggle && drawer) {
      var isOpen = drawer.classList.contains('is-open');
      navToggle.setAttribute(
        'aria-label',
        isEn ? (isOpen ? 'Close menu' : 'Open menu') : (isOpen ? 'إغلاق القائمة' : 'فتح القائمة')
      );
    }

    if (opts.announce) {
      var liveRegion = document.getElementById('site-live-region');
      if (liveRegion) {
        liveRegion.textContent = isEn ? 'Switched language to English.' : 'تم التبديل إلى اللغة العربية.';
      }
    }
  }

  function initLanguage() {
    // R2-WUI-13: Eagerly snapshot pristine Arabic [data-i18n] DOM before any user interaction
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      snapshotArabicElement(el);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      if (!arAriaCache.has(el)) {
        arAriaCache.set(el, el.getAttribute('aria-label') || '');
      }
    });

    var initialLang = readSavedLang();
    if (initialLang === 'en') {
      applyLanguage('en', { announce: false });
    } else {
      currentLang = 'ar';
    }

    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = currentLang === 'en' ? 'ar' : 'en';
        saveLang(next);
        applyLanguage(next, { announce: true });
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Theme Controller (Dark Default + Persistent Toggle + Screen Sync)
     ------------------------------------------------------------------------ */
  function readSavedTheme() {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
    } catch (err) {
      return 'dark';
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (err) {
      // Ignore private-mode storage restrictions cleanly
    }
  }

  function getCaptionForButton(btn) {
    if (currentLang === 'en') {
      return btn.getAttribute('data-variant-caption-en') || btn.getAttribute('data-variant-caption-ar') || '';
    }
    return btn.getAttribute('data-variant-caption-ar') || btn.getAttribute('data-variant-caption-en') || '';
  }

  function applyVariantButton(group, btn, theme) {
    var targetImgId = group.getAttribute('data-variant-target');
    var targetZoomId = group.getAttribute('data-variant-zoom');
    var targetFrameId = group.getAttribute('data-variant-frame');
    var targetImg = targetImgId ? document.getElementById(targetImgId) : null;
    var targetZoom = targetZoomId ? document.getElementById(targetZoomId) : null;
    var targetFrame = targetFrameId ? document.getElementById(targetFrameId) : null;

    var activeTheme = theme || getActiveTheme();
    var newSrc = btn.getAttribute('data-variant-src');
    if (!newSrc) {
      newSrc = activeTheme === 'light'
        ? btn.getAttribute('data-variant-light')
        : btn.getAttribute('data-variant-dark');
    }
    var newCaption = getCaptionForButton(btn);
    var frameType = btn.getAttribute('data-variant-frame-type');

    if (targetImg && newSrc) {
      targetImg.setAttribute('src', newSrc);
      if (newCaption) targetImg.setAttribute('alt', newCaption);
    }
    if (targetZoom && newSrc) {
      targetZoom.setAttribute('data-lightbox-src', newSrc);
      if (newCaption) targetZoom.setAttribute('data-lightbox-caption', newCaption);
    }
    if (targetFrame && frameType) {
      targetFrame.className = frameType === 'phone' ? 'showcase-phone-frame' : 'showcase-desktop-frame';
    }

    group.querySelectorAll('.variant-btn').forEach(function (b) {
      var active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }

  function syncHeroScreensToTheme(theme) {
    var isLight = theme === 'light';
    var isEn = currentLang === 'en';
    var desktopSrc = isLight ? './assets/screens/desktop-light-ar.png' : './assets/screens/desktop-dark-ar.png';
    var desktopCaption = isEn
      ? (isLight ? 'ShareDone Desktop & Network Doctor — Light Mode' : 'ShareDone Desktop & Network Doctor — Dark Mode')
      : (isLight ? 'واجهة ShareDone على الكمبيوتر وفاحص الشبكة — الوضع الفاتح' : 'واجهة ShareDone على الكمبيوتر وفاحص الشبكة — الوضع الداكن');

    var iphoneSrc = isLight ? './assets/screens/iphone-light-ar.png' : './assets/screens/iphone-dark-ar.png';
    var iphoneCaption = isEn
      ? (isLight ? 'ShareDone iPhone Safari Client — Light Mode' : 'ShareDone iPhone Safari Client — Dark Mode')
      : (isLight ? 'واجهة ShareDone على متصفح الآيفون — الوضع الفاتح' : 'واجهة ShareDone على متصفح الآيفون — الوضع الداكن');

    var desktopImg = document.getElementById('hero-desktop-img');
    var desktopZoom = document.getElementById('hero-desktop-zoom');
    if (desktopImg) {
      desktopImg.setAttribute('src', desktopSrc);
      desktopImg.setAttribute('alt', desktopCaption);
    }
    if (desktopZoom) {
      desktopZoom.setAttribute('data-lightbox-src', desktopSrc);
      desktopZoom.setAttribute('data-lightbox-caption', desktopCaption);
    }

    var iphoneImg = document.getElementById('hero-iphone-img');
    var iphoneZoom = document.getElementById('hero-iphone-zoom');
    if (iphoneImg) {
      iphoneImg.setAttribute('src', iphoneSrc);
      iphoneImg.setAttribute('alt', iphoneCaption);
    }
    if (iphoneZoom) {
      iphoneZoom.setAttribute('data-lightbox-src', iphoneSrc);
      iphoneZoom.setAttribute('data-lightbox-caption', iphoneCaption);
    }
  }

  function syncShowcaseScreensToTheme(theme) {
    document.querySelectorAll('[data-theme-sync="screen"]').forEach(function (group) {
      var targetBtn = group.querySelector('[data-variant-mode="' + theme + '"]');
      if (targetBtn) {
        applyVariantButton(group, targetBtn, theme);
      }
    });

    document.querySelectorAll('[data-theme-sync="pair"]').forEach(function (group) {
      var activeBtn = group.querySelector('.variant-btn.is-active') || group.querySelector('.variant-btn');
      if (activeBtn) {
        applyVariantButton(group, activeBtn, theme);
      }
    });
  }

  function applyTheme(theme, options) {
    var normalized = theme === 'light' ? 'light' : 'dark';
    var isLight = normalized === 'light';
    var isEn = currentLang === 'en';
    var opts = options || {};

    document.documentElement.setAttribute('data-theme', normalized);

    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isLight ? '#F5F6F1' : '#090A08');
    }

    var favicon = document.getElementById('site-favicon');
    if (favicon) {
      favicon.setAttribute('href', isLight ? './assets/brand/favicon-light.svg' : './assets/brand/favicon-dark.svg');
    }

    var logoSrc = isLight ? './assets/brand/logo-light.svg' : './assets/brand/logo-dark.svg';
    document.querySelectorAll('[data-brand-logo]').forEach(function (img) {
      img.setAttribute('src', logoSrc);
    });

    var nextShortLabel = isEn
      ? (isLight ? 'Dark' : 'Light')
      : (isLight ? 'الوضع الداكن' : 'الوضع الفاتح');
    var nextLongLabel = isEn
      ? (isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode')
      : (isLight ? 'التبديل إلى الوضع الداكن' : 'التبديل إلى الوضع الفاتح');

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(isLight));
      btn.setAttribute('aria-label', nextLongLabel);
    });

    document.querySelectorAll('[data-theme-label]').forEach(function (el) {
      el.textContent = nextShortLabel;
    });

    document.querySelectorAll('[data-theme-label-long]').forEach(function (el) {
      el.textContent = nextLongLabel;
    });

    if (opts.syncScreens) {
      syncHeroScreensToTheme(normalized);
      syncShowcaseScreensToTheme(normalized);
    }

    if (opts.announce) {
      var liveRegion = document.getElementById('site-live-region');
      if (liveRegion) {
        liveRegion.textContent = isEn
          ? (isLight ? 'Light mode enabled.' : 'Dark mode enabled.')
          : (isLight ? 'تم تفعيل الوضع الفاتح.' : 'تم تفعيل الوضع الداكن.');
      }
    }
  }

  function initTheme() {
    var initialTheme = readSavedTheme();
    applyTheme(initialTheme, { syncScreens: true, announce: false });

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = getActiveTheme() === 'light' ? 'dark' : 'light';
        saveTheme(next);
        applyTheme(next, { syncScreens: true, announce: true });
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Sticky Header & Accessible Mobile Drawer
     ------------------------------------------------------------------------ */
  function initHeader() {
    var header = document.getElementById('site-header');
    var toggleBtn = document.getElementById('nav-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var iconMenu = document.getElementById('nav-icon-menu');
    var iconClose = document.getElementById('nav-icon-close');

    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (!toggleBtn || !drawer) return;

    function setDrawerOpen(isOpen) {
      var isEn = currentLang === 'en';
      drawer.classList.toggle('is-open', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute(
        'aria-label',
        isEn ? (isOpen ? 'Close menu' : 'Open menu') : (isOpen ? 'إغلاق القائمة' : 'فتح القائمة')
      );
      if (iconMenu) iconMenu.style.display = isOpen ? 'none' : 'block';
      if (iconClose) iconClose.style.display = isOpen ? 'block' : 'none';
    }

    toggleBtn.addEventListener('click', function () {
      setDrawerOpen(!drawer.classList.contains('is-open'));
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1140 && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        toggleBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Accessible RTL/LTR Tablist Factory (Showcase & How-to-Use)
     ------------------------------------------------------------------------ */
  function initTabGroup(tabSelector, panelSelector, attrName) {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(tabSelector));
    var panels = Array.prototype.slice.call(document.querySelectorAll(panelSelector));
    if (!tabs.length || !panels.length) return;

    function activateTab(tabId, focusTab) {
      tabs.forEach(function (tab) {
        var selected = tab.getAttribute(attrName) === tabId;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        if (selected && focusTab) tab.focus();
      });

      panels.forEach(function (panel) {
        var match = panel.getAttribute(attrName + '-panel') === tabId;
        panel.classList.toggle('is-active', match);
        if (match) panel.removeAttribute('hidden');
        else panel.setAttribute('hidden', '');
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab.getAttribute(attrName), false);
      });

      tab.addEventListener('keydown', function (e) {
        var nextIndex = null;
        var isRtl = document.documentElement.getAttribute('dir') !== 'ltr';
        if (e.key === 'ArrowLeft') {
          nextIndex = isRtl ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
        } else if (e.key === 'ArrowRight') {
          nextIndex = isRtl ? (index - 1 + tabs.length) % tabs.length : (index + 1) % tabs.length;
        } else if (e.key === 'Home') {
          nextIndex = 0;
        } else if (e.key === 'End') {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          e.preventDefault();
          activateTab(tabs[nextIndex].getAttribute(attrName), true);
        }
      });
    });
  }

  function initShowcaseVariants() {
    document.querySelectorAll('[data-variant-group]').forEach(function (group) {
      var buttons = group.querySelectorAll('.variant-btn');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyVariantButton(group, btn, getActiveTheme());
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Accessible Lightbox Modal
     ------------------------------------------------------------------------ */
  function initLightbox() {
    var modal = document.getElementById('lightbox');
    var img = document.getElementById('lightbox-img');
    var caption = document.getElementById('lightbox-caption');
    var closeBtn = document.getElementById('lightbox-close');

    if (!modal || !img || !closeBtn) return;

    var lastFocused = null;

    function openLightbox(src, title, triggerEl) {
      if (!src) return;
      var fallback = currentLang === 'en' ? 'Zoomed preview' : 'معاينة مكبّرة';
      lastFocused = triggerEl || document.activeElement;
      img.setAttribute('src', src);
      img.setAttribute('alt', title || fallback);
      if (caption) caption.textContent = title || fallback;

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      closeBtn.focus();
    }

    function closeLightbox() {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-lightbox-src]');
      if (!trigger) return;
      e.preventDefault();
      var src = trigger.getAttribute('data-lightbox-src');
      var title = trigger.getAttribute('data-lightbox-caption');
      openLightbox(src, title, trigger);
    });

    closeBtn.addEventListener('click', closeLightbox);

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeLightbox();
      }
    });

    var LIGHTBOX_FOCUSABLE =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        closeLightbox();
        return;
      }
      if (e.key === 'Tab') {
        var focusables = Array.prototype.slice.call(modal.querySelectorAll(LIGHTBOX_FOCUSABLE));
        if (!focusables.length) {
          e.preventDefault();
          return;
        }
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !modal.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !modal.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaq() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
    if (!items.length) return;

    items.forEach(function (item) {
      var trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        var wasOpen = item.classList.contains('is-open');

        items.forEach(function (other) {
          other.classList.remove('is-open');
          var otherBtn = other.querySelector('.faq-trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!wasOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Release Metadata Hydration (./downloads/release-meta.json) + Copy SHA
     ------------------------------------------------------------------------ */
  function normalizeRelativeUrl(rawUrl, fallbackFileName) {
    var candidate = typeof rawUrl === 'string' ? rawUrl.trim() : '';
    if (
      candidate &&
      !/^https?:\/\//i.test(candidate) &&
      candidate.indexOf('//') !== 0 &&
      candidate.indexOf('/') !== 0
    ) {
      return candidate.indexOf('./') === 0 ? candidate : './' + candidate;
    }
    return './downloads/' + fallbackFileName;
  }

  function formatBytes(bytes) {
    if (!bytes || typeof bytes !== 'number' || bytes <= 0) return '';
    if (bytes >= 1024 * 1024) {
      return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    }
    return Math.round(bytes / 1024) + ' KB';
  }

  function isRealSha256(val) {
    return typeof val === 'string' && /^[a-f0-9]{16,128}$/i.test(val.trim());
  }

  function truncateSha256(hash) {
    var clean = hash.trim();
    if (clean.length <= 26) return clean;
    return clean.slice(0, 12) + '…' + clean.slice(-12);
  }

  function fallbackCopyText(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('aria-hidden', 'true');
      ta.contentEditable = 'true';
      ta.readOnly = false;
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '0';
      ta.style.width = '1px';
      ta.style.height = '1px';
      ta.style.padding = '0';
      ta.style.border = '0';
      ta.style.outline = 'none';
      ta.style.boxShadow = 'none';
      ta.style.background = 'transparent';
      ta.style.opacity = '0.01';
      ta.style.fontSize = '16px';
      var prevX = window.scrollX || 0;
      var prevY = window.scrollY || 0;
      document.body.appendChild(ta);

      var sel = window.getSelection ? window.getSelection() : null;
      var savedRange = sel && sel.rangeCount > 0 ? sel.getRangeAt(0) : null;

      try {
        ta.focus({ preventScroll: true });
        ta.select();
        if (typeof document.createRange === 'function' && sel) {
          var range = document.createRange();
          range.selectNodeContents(ta);
          sel.removeAllRanges();
          sel.addRange(range);
        }
        if (typeof ta.setSelectionRange === 'function') {
          ta.setSelectionRange(0, text.length);
        }
        var ok = Boolean(document.execCommand && document.execCommand('copy'));
        if (ok) resolve();
        else reject(new Error('copy failed'));
      } catch (err) {
        reject(err);
      } finally {
        ta.readOnly = true;
        ta.contentEditable = 'false';
        // R2-WUI-08: Blur before removing & restore scroll position if WebKit jumped on focus()
        try {
          ta.blur();
        } catch (blurErr) {
          // ignore blur errors
        }
        if (ta.parentNode) {
          ta.parentNode.removeChild(ta);
        }
        if (sel) {
          try {
            sel.removeAllRanges();
            if (savedRange) sel.addRange(savedRange);
          } catch (restoreErr) {
            // ignore selection restore errors
          }
        }
        if (
          typeof window.scrollTo === 'function' &&
          ((window.scrollX || 0) !== prevX || (window.scrollY || 0) !== prevY)
        ) {
          try {
            window.scrollTo(prevX, prevY);
          } catch (scrollErr) {
            // ignore scroll restore errors
          }
        }
      }
    });
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopyText(text);
      });
    }
    return fallbackCopyText(text);
  }

  function hydratePlatform(platformKey, rawData, fallbackData) {
    var data = Object.assign({}, fallbackData, rawData || {});
    var fileName = data.fileName || fallbackData.fileName;
    var downloadUrl = normalizeRelativeUrl(data.downloadUrl, fileName);
    var sizeText =
      data.sizeLabel && data.sizeLabel !== '...'
        ? data.sizeLabel
        : formatBytes(data.sizeBytes) || fallbackData.sizeLabel;

    document.querySelectorAll('[data-' + platformKey + '="fileName"]').forEach(function (el) {
      el.textContent = fileName;
    });

    document.querySelectorAll('[data-' + platformKey + '="minOs"]').forEach(function (el) {
      el.textContent = data.minOs || fallbackData.minOs;
    });

    document.querySelectorAll('[data-' + platformKey + '="sizeLabel"]').forEach(function (el) {
      el.textContent = sizeText;
    });

    document.querySelectorAll('[data-download-link="' + platformKey + '"]').forEach(function (link) {
      link.setAttribute('href', downloadUrl);
      link.setAttribute('download', fileName);
    });

    var shaValid = isRealSha256(data.sha256);
    var shaClean = shaValid ? data.sha256.trim().toLowerCase() : '';
    var shaDisplay = shaValid ? truncateSha256(shaClean) : '';

    document.querySelectorAll('[data-' + platformKey + '="sha256"]').forEach(function (el) {
      if (shaValid) {
        el.textContent = shaDisplay;
        el.setAttribute('title', shaClean);
      }
    });

    document.querySelectorAll('[data-copy-sha="' + platformKey + '"]').forEach(function (btn) {
      if (shaValid) {
        btn.disabled = false;
        btn.setAttribute('aria-disabled', 'false');
        btn.setAttribute('data-sha-full', shaClean);
      } else {
        btn.disabled = true;
        btn.setAttribute('aria-disabled', 'true');
        btn.removeAttribute('data-sha-full');
      }
    });
  }

  function applyReleaseMeta(meta) {
    var merged = meta && typeof meta === 'object' ? meta : DEFAULT_RELEASE_META;
    var version = String(merged.version || DEFAULT_RELEASE_META.version).replace(/^v/i, '');
    currentMetaVersion = version;

    document.querySelectorAll('[data-meta="version"]').forEach(function (el) {
      el.textContent = version;
    });

    hydratePlatform('android', merged.android, DEFAULT_RELEASE_META.android);
    hydratePlatform('windows', merged.windows, DEFAULT_RELEASE_META.windows);
  }

  function initCopyShaButtons() {
    document.querySelectorAll('[data-copy-sha]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var fullHash = btn.getAttribute('data-sha-full');
        if (!fullHash) return;

        copyTextToClipboard(fullHash)
          .then(function () {
            var isEn = currentLang === 'en';
            var labelEl = btn.querySelector('[data-copy-label]');
            btn.classList.add('is-copied');
            if (labelEl) labelEl.textContent = isEn ? 'Copied' : 'تم النسخ';
            var liveRegion = document.getElementById('site-live-region');
            if (liveRegion) {
              liveRegion.textContent = isEn
                ? 'SHA-256 checksum copied to clipboard.'
                : 'تم نسخ بصمة التحقق SHA-256.';
            }

            var prevTimer = copyResetTimers.get(btn);
            if (prevTimer) {
              window.clearTimeout(prevTimer);
            }
            var timer = window.setTimeout(function () {
              copyResetTimers.delete(btn);
              btn.classList.remove('is-copied');
              if (labelEl) labelEl.textContent = currentLang === 'en' ? 'Copy' : 'نسخ';
            }, 2200);
            copyResetTimers.set(btn, timer);
          })
          .catch(function () {
            var isEn = currentLang === 'en';
            var liveRegion = document.getElementById('site-live-region');
            if (liveRegion) {
              liveRegion.textContent = isEn
                ? 'Could not copy SHA-256 checksum — select and copy manually.'
                : 'تعذّر نسخ بصمة التحقق SHA-256 — حدد النص وانسخه يدوياً.';
            }
          });
      });
    });
  }

  function loadReleaseMeta() {
    applyReleaseMeta(DEFAULT_RELEASE_META);

    if (window.location.protocol === 'file:' || typeof window.fetch !== 'function') {
      return;
    }

    window
      .fetch('./downloads/release-meta.json', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        if (data && typeof data === 'object') {
          applyReleaseMeta(data);
        }
      })
      .catch(function () {
        // Keep exact embedded release defaults if offline fetch fails
      });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initTabGroup('[role="tab"][data-showcase]', '[role="tabpanel"][data-showcase-panel]', 'data-showcase');
    initTabGroup('[role="tab"][data-guide]', '[role="tabpanel"][data-guide-panel]', 'data-guide');
    initShowcaseVariants();
    initLanguage();
    initTheme();
    initLightbox();
    initFaq();
    initCopyShaButtons();
    loadReleaseMeta();
  });
})();

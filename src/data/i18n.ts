export type Lang = 'en' | 'ar' | 'de' | 'fr';

export interface CopyBundle {
  dir: 'ltr' | 'rtl';
  langName: string;
  nav: {
    features: string;
    privacy: string;
    compare: string;
    download: string;
    faq: string;
    cta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    btnDirect: string;
    btnStore: string;
    btnMacSoon: string;
    macDetectedNote: string;
    trustItems: string[];
    demoHint: string;
  };
  demo: {
    weatherLabel: string;
    weathers: { id: 'rain' | 'storm' | 'snow' | 'sunny' | 'night'; label: string; temp: string }[];
    searchPlaceholder: string;
    shieldTitle: string;
    adsBlocked: string;
    trackersCleaned: string;
    sponsorsSkipped: string;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      tag: string;
      title: string;
      desc: string;
      metric: string;
    }[];
  };
  privacy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    urlBeforeLabel: string;
    urlAfterLabel: string;
    pillars: { title: string; desc: string }[];
  };
  compare: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cols: [string, string, string, string, string];
    rows: { feature: string; kovano: boolean | string; chrome: boolean | string; edge: boolean | string; brave: boolean | string }[];
  };
  download: {
    eyebrow: string;
    title: string;
    subtitle: string;
    winDirectTitle: string;
    winDirectBadge: string;
    winDirectDesc: string;
    winDirectBtn: string;
    winDirectSpecs: string[];
    smartScreenTip: string;
    storeTitle: string;
    storeBadge: string;
    storeDesc: string;
    storeBtn: string;
    storeSpecs: string[];
    macTitle: string;
    macBadge: string;
    macDesc: string;
    macBtn: string;
    macNotifySuccess: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };
  footer: {
    tagline: string;
    rights: string;
    privacyNote: string;
  };
}

export const COPY: Record<Lang, CopyBundle> = {
  en: {
    dir: 'ltr',
    langName: 'English',
    nav: {
      features: 'Features',
      privacy: 'Privacy',
      compare: 'Compare',
      download: 'Download',
      faq: 'FAQ',
      cta: 'Download Free'
    },
    hero: {
      badge: 'Kovano Browser 2.0 · v6.5.0 · Chromium 161 C++',
      titleLine1: 'The browser that feels',
      titleAccent: 'alive, private, and built for speed.',
      subtitle:
        'Compiled natively from Chromium 161 C++ with a real-time Living Sky weather header, zero-latency ad & spy-link blocking, built-in RAR/ZIP/7Z extractor, VideoPro audio engine, and Phone ↔ PC Drop.',
      btnDirect: 'Download for Windows (.exe)',
      btnStore: 'Get on Microsoft Store',
      btnMacSoon: 'macOS Version — Coming Soon',
      macDetectedNote: 'You are visiting from macOS. Windows 10/11 is live now — macOS Apple Silicon (.dmg) is next.',
      trustItems: ['100% Free Forever', 'Zero Telemetry & Tracking', 'Full Chrome Web Store Support', 'No Admin Required'],
      demoHint: 'Interactive Preview — Switch weather, search engine, or toggle Kovano Shield live:'
    },
    demo: {
      weatherLabel: 'Living Sky C++',
      weathers: [
        { id: 'rain', label: 'Rain', temp: '12°C' },
        { id: 'storm', label: 'Storm', temp: '9°C' },
        { id: 'snow', label: 'Snow', temp: '-2°C' },
        { id: 'sunny', label: 'Sunny', temp: '24°C' },
        { id: 'night', label: 'Starry Night', temp: '14°C' }
      ],
      searchPlaceholder: 'Search privately or enter URL...',
      shieldTitle: 'Kovano Shield Active',
      adsBlocked: 'Ads Blocked',
      trackersCleaned: 'Spy Links Cleaned',
      sponsorsSkipped: 'YT Sponsors Skipped'
    },
    features: {
      eyebrow: 'BUILT-IN SUPERPOWERS',
      title: 'Everything you normally install 8 apps for — engineered natively.',
      subtitle: 'Zero bloat, zero subscriptions. Every tool runs locally on your machine with full speed and privacy.',
      items: [
        {
          tag: 'NATIVE C++ UI',
          title: 'Kovano Living Sky',
          desc: 'A 24fps C++ animated sky seamlessly painted across your tab strip, toolbar, and bookmarks bar — synced live to your real-world local weather.',
          metric: '24fps · <1% CPU'
        },
        {
          tag: 'NO WINRAR NEEDED',
          title: 'Kovano Unpack (RAR / ZIP / 7Z)',
          desc: 'Preview, extract, play videos, and delete .zip, .rar, .7z, and .tar.gz archives directly inside Kovano with automatic download prompts and Zip-Slip protection.',
          metric: 'ZIP · RAR · 7Z · TAR'
        },
        {
          tag: 'MEDIA ENGINE',
          title: 'VideoPro + Soft-Resume Audio',
          desc: 'Up to 400% volume boost, 5-preset Audio EQ, 4x speed, A-B loop, PiP, HD frame capture, and Smart Soft-Resume Fade-In so paused videos never blast your ears.',
          metric: '400% · 5-Band EQ'
        },
        {
          tag: 'INSTANT TRANSFER',
          title: 'Kovano Drop (Phone ↔ PC)',
          desc: 'Scan a QR code to beam photos, 4K videos, and files between any iPhone/Android and your PC over 5G/4G or local Wi-Fi — no cables, no cloud login.',
          metric: '5G + LAN Wi-Fi'
        },
        {
          tag: 'VISUAL COMFORT',
          title: 'Native C++ Global Dark Mode',
          desc: 'Powered by Chromium’s Blink CIELAB engine — transforms bright websites into crisp obsidian dark mode without breaking photos, colors, or buttons.',
          metric: 'CIELAB Native'
        },
        {
          tag: 'PRODUCTIVITY SUITE',
          title: 'AI Panel, 3-Mode Screenshot & Tab Lock',
          desc: 'Built-in AI Side Panel, multi-monitor Area & Full-Page SPA screenshots, PIN-protected Tab Lock, Reader Mode, PDF reader, and Google profile sync.',
          metric: 'All-in-One'
        }
      ]
    },
    privacy: {
      eyebrow: 'PRIVACY BY ARCHITECTURE',
      title: 'Browse without being followed across the internet.',
      subtitle:
        'Kovano disables Google crash reporting & telemetry at compile time, blocks YouTube ads & creator sponsors, and strips spy parameters from URLs in 0ms.',
      urlBeforeLabel: 'Before (Tracked Link)',
      urlAfterLabel: 'After Kovano C++ Cleaner (0ms)',
      pillars: [
        {
          title: 'C++ Anti-Tracking URL Cleaner',
          desc: 'Automatically strips fbclid, gclid, msclkid, utm_*, igshid, and email trackers before the page even loads.'
        },
        {
          title: '1-Click Private Search Switcher',
          desc: 'Switch seamlessly between Google, DuckDuckGo (Zero-Tracking), and Perplexity AI directly from your Start Page.'
        },
        {
          title: 'Zero Background Telemetry',
          desc: 'Built with official reporting disabled, local-only helper APIs locked to 127.0.0.1, and instant 1-click Site Clean.'
        }
      ]
    },
    compare: {
      eyebrow: 'HONEST COMPARISON',
      title: 'How Kovano Browser 2.0 stacks up.',
      subtitle: 'Full Chromium 161 compatibility — with exclusive superpowers no other desktop browser ships out of the box.',
      cols: ['Capability', 'Kovano 2.0', 'Chrome', 'Edge', 'Brave'],
      rows: [
        { feature: 'Native C++ Living Sky Weather Header', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'Built-in RAR / ZIP / 7Z Extractor (Kovano Unpack)', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'Zero-Delay YouTube Ad & SponsorBlock Skipper', kovano: true, chrome: false, edge: false, brave: 'Ads only' },
        { feature: 'C++ Anti-Tracking URL Parameter Cleaner', kovano: true, chrome: false, edge: false, brave: true },
        { feature: 'VideoPro 400% Booster, EQ & Soft-Resume', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'Phone ↔ PC Instant QR Transfer (Kovano Drop)', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'Full Chrome Web Store & Google Sign-In', kovano: true, chrome: true, edge: true, brave: true }
      ]
    },
    download: {
      eyebrow: 'GET KOVANO BROWSER 2.0',
      title: 'Ready in 30 seconds. Completely free.',
      subtitle: 'Choose direct Windows installer (.exe) or 1-click Microsoft Store installation with automatic updates.',
      winDirectTitle: 'Windows Direct Installer',
      winDirectBadge: 'v6.5.0 · 64-bit (.exe)',
      winDirectDesc: 'Standalone installer for Windows 10 & 11. Installs cleanly without Administrator rights or Microsoft account.',
      winDirectBtn: 'Download Setup.exe',
      winDirectSpecs: ['Windows 10 & 11 (x64)', 'Per-user install (no admin needed)', 'Includes .pdf reader association'],
      smartScreenTip: 'Tip: If Windows SmartScreen appears on a fresh release, click "More info" → "Run anyway" — or install via Microsoft Store below.',
      storeTitle: 'Microsoft Store',
      storeBadge: 'Microsoft Signed · Zero Warnings',
      storeDesc: 'Digitally signed and verified by Microsoft Store with automatic silent background updates.',
      storeBtn: 'Open Microsoft Store',
      storeSpecs: ['Store ID: 9NXH124FLXFZ', 'Automatic background updates', 'Zero SmartScreen warnings'],
      macTitle: 'macOS (Apple Silicon & Intel)',
      macBadge: 'Coming Soon',
      macDesc: 'Native macOS .dmg build for M1/M2/M3/M4 and Intel Macs is currently in preparation.',
      macBtn: 'Notify me when Mac launches',
      macNotifySuccess: 'Saved! We will announce the macOS .dmg release right here.'
    },
    faq: {
      eyebrow: 'QUESTIONS & ANSWERS',
      title: 'Everything you need to know.',
      items: [
        {
          q: 'Is Kovano Browser 2.0 really 100% free?',
          a: 'Yes. Every single feature — Living Sky, Kovano Shield, Kovano Unpack, VideoPro, AI Side Panel, and Kovano Drop — is completely free with no subscriptions or paywalls.'
        },
        {
          q: 'Can I sign into Gmail, YouTube, and install Chrome extensions?',
          a: 'Yes! Kovano is compiled from full standalone Chromium 161 C++, so Google Sign-In, Gmail, YouTube, Netflix/Widevine, and Chrome Web Store extensions all work natively.'
        },
        {
          q: 'Does Kovano open PDF files and extract RAR / ZIP archives?',
          a: 'Yes. Kovano includes Chromium’s native PDFium reader (with Windows .pdf file association) plus Kovano Unpack to preview, extract, and delete .zip, .rar, .7z, and .tar.gz archives safely inside the browser.'
        },
        {
          q: 'Why does Windows SmartScreen sometimes appear on direct .exe downloads?',
          a: 'Microsoft SmartScreen shows a standard warning for newly published direct .exe installers until they build download reputation or use paid EV signing. If you prefer instant 1-click installation with zero warnings, use our verified Microsoft Store listing.'
        },
        {
          q: 'When will Kovano Browser be available for macOS?',
          a: 'Windows 10/11 is our primary live release today (v6.5.0). A dedicated macOS (.dmg) version for Apple Silicon and Intel Macs is next on our roadmap.'
        }
      ]
    },
    footer: {
      tagline: 'Crafted for speed, privacy, and everyday delight.',
      rights: '© 2026 Kovano Browser. Built on Chromium.',
      privacyNote: 'Zero telemetry · Local-first privacy'
    }
  },

  ar: {
    dir: 'rtl',
    langName: 'العربية',
    nav: {
      features: 'المميزات',
      privacy: 'الخصوصية',
      compare: 'المقارنة',
      download: 'التحميل',
      faq: 'الأسئلة',
      cta: 'تحميل مجاني'
    },
    hero: {
      badge: 'Kovano Browser 2.0 · الإصدار 6.5.0 · محرك \u2066Chromium 161 C++\u2069',
      titleLine1: 'المتصفح الذي يجمع بين',
      titleAccent: 'الجمال الحيّ، الخصوصية المطلقة، والسرعة.',
      subtitle:
        'مبني أصلياً من كود \u2066Chromium 161 C++\u2069 مع سماء الطقس المتحركة Living Sky، ومانع إعلانات وتنظيف روابط التتبع بسرعة 0ms، وفك ضغط ملفات \u2066RAR/ZIP/7Z\u2069 مدمج، ومحرك VideoPro، ونقل الملفات بين الهاتف والحاسوب.',
      btnDirect: 'تحميل مباشر لويندوز (.exe)',
      btnStore: 'من متجر مايكروسوفت الرسمي',
      btnMacSoon: 'نسخة الماك (macOS) — قريباً',
      macDetectedNote: 'أنت تتصفح من جهاز Mac. نسخة ويندوز 10/11 متاحة الآن — ونسخة macOS (.dmg) قيد التجهيز.',
      trustItems: ['مجاني 100% للأبد', 'بدون تتبع أو تجسس', 'يدعم إضافات Chrome بالكامل', 'تثبيت بدون صلاحيات مسؤول'],
      demoHint: 'معاينة تفاعلية حية — جرّب تغيير الطقس أو محرك البحث أو درع الخصوصية مباشرة:'
    },
    demo: {
      weatherLabel: 'سماء كوفانو الحية',
      weathers: [
        { id: 'rain', label: 'مطر', temp: '12°C' },
        { id: 'storm', label: 'عاصفة', temp: '9°C' },
        { id: 'snow', label: 'ثلج', temp: '-2°C' },
        { id: 'sunny', label: 'مشمس', temp: '24°C' },
        { id: 'night', label: 'ليل ونجوم', temp: '14°C' }
      ],
      searchPlaceholder: 'ابحث بخصوصية أو أدخل رابط الموقع...',
      shieldTitle: 'درع كوفانو مفعّل',
      adsBlocked: 'إعلان محجوب',
      trackersCleaned: 'رابط تتبع منظّف',
      sponsorsSkipped: 'إعلان رعاية مُتخطّى'
    },
    features: {
      eyebrow: 'قدرات مدمجة وحصرية',
      title: 'كل ما كنت تثبّت لأجله 8 برامج — مدمج أصلياً داخل متصفح واحد.',
      subtitle: 'بدون بطء وبدون اشتراكات. كل أداة تعمل محلياً على جهازك بأقصى سرعة وأعلى خصوصية.',
      items: [
        {
          tag: 'واجهة C++ أصلية',
          title: 'سماء كوفانو الحية (Living Sky)',
          desc: 'سماء متحركة بـ 24 إطاراً في الثانية مرسومة بلغة C++ عبر شريط التبويبات والأدوات والمفضلة — تتزامن تلقائياً مع طقس مدينتك الحقيقي.',
          metric: '24fps · أقل من 1% معالج'
        },
        {
          tag: 'لا حاجة لـ WinRAR',
          title: 'فك الضغط المدمج (Kovano Unpack)',
          desc: 'استعرض وفك ضغط ملفات .zip و .rar و .7z و .tar.gz وشغّل الفيديوهات أو احذف الملفات مباشرة من داخل المتصفح مع حماية ضد Zip-Slip.',
          metric: 'ZIP · RAR · 7Z · TAR'
        },
        {
          tag: 'محرك الوسائط',
          title: 'VideoPro + استئناف صوتي ناعم',
          desc: 'رفع الصوت حتى 400%، ومعادل صوت بـ 5 أوضاع، وتسريع 4x، وتكرار A-B، وصورة داخل صورة، مع تدرج صوتي ناعم يمنع قفزة الصوت عند استئناف الفيديو.',
          metric: '400% · معادل 5 أوضاع'
        },
        {
          tag: 'نقل فوري',
          title: 'Kovano Drop (الهاتف ↔ الحاسوب)',
          desc: 'امسح رمز QR لنقل الصور وفيديوهات 4K والملفات بين أي هاتف وحاسوبك عبر 5G/4G أو الواي فاي المحلي — بدون كابلات وبدون حسابات سحابية.',
          metric: '5G + Wi-Fi محلي'
        },
        {
          tag: 'راحة للعين',
          title: 'الوضع الليلي الشامل بلغة C++',
          desc: 'يعمل عبر محرك Blink CIELAB الأصلي — يحوّل المواقع البيضاء إلى وضع ليلي فخم ومتوازن بدون تشويه الصور أو الألوان.',
          metric: 'محرك CIELAB أصلي'
        },
        {
          tag: 'أدوات متكاملة',
          title: 'لوحة الذكاء الاصطناعي + لقطة شاشة + قفل التبويب',
          desc: 'لوحة AI جانبية مدمجة، ولقطة شاشة بـ 3 أوضاع (متعددة الشاشات وصفحة كاملة)، وقفل التبويبات برمز PIN، ووضع القراءة، وقارئ PDF أصلي.',
          metric: 'الكل في واحد'
        }
      ]
    },
    privacy: {
      eyebrow: 'الخصوصية في صميم البناء',
      title: 'تصفّح الإنترنت دون أن تتبعك الشركات من موقع لآخر.',
      subtitle:
        'يُعطّل كوفانو إرسال التقارير والتتبع من لحظة تجميع الكود، ويحجب إعلانات يوتيوب والرعايات، ويزيل معرّفات التجسس من الروابط في 0 ملي ثانية.',
      urlBeforeLabel: 'قبل التنظيف (رابط مُتتبّع)',
      urlAfterLabel: 'بعد منظّف كوفانو C++ (0ms)',
      pillars: [
        {
          title: 'تنظيف روابط التتبع بلغة C++',
          desc: 'يزيل تلقائياً fbclid و gclid و msclkid و utm_* و igshid قبل أن تُحمّل الصفحة أصلاً.'
        },
        {
          title: 'مبدّل محرك البحث الخاص بضغطة واحدة',
          desc: 'بدّل فوراً بين Google و DuckDuckGo (بدون تتبع) و Perplexity AI مباشرة من الصفحة الرئيسية.'
        },
        {
          title: 'صفر تتبع في الخلفية',
          desc: 'تقارير التتبع معطّلة بالكامل، والخدمات المحلية مقفولة على 127.0.0.1 فقط، مع زر تنظيف الموقع بضغطة واحدة.'
        }
      ]
    },
    compare: {
      eyebrow: 'مقارنة واضحة',
      title: 'لماذا يتفوق Kovano Browser 2.0؟',
      subtitle: 'توافق كامل 100% مع محرك Chromium 161 — مع مميزات حصرية لا يوفرها أي متصفح آخر.',
      cols: ['الميزة', 'Kovano 2.0', 'Chrome', 'Edge', 'Brave'],
      rows: [
        { feature: 'سماء الطقس الحية المدمجة بلغة C++ (Living Sky)', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'فك ضغط RAR / ZIP / 7Z مدمج (Kovano Unpack)', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'حجب إعلانات يوتيوب + تخطي الرعايات SponsorBlock', kovano: true, chrome: false, edge: false, brave: 'إعلانات فقط' },
        { feature: 'منظّف روابط التتبع C++ (fbclid / gclid / utm)', kovano: true, chrome: false, edge: false, brave: true },
        { feature: 'محرك VideoPro (400% + EQ + استئناف صوتي ناعم)', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'نقل الملفات عبر QR بين الهاتف والحاسوب (Drop)', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'دعم كامل لإضافات Chrome وتسجيل دخول Google', kovano: true, chrome: true, edge: true, brave: true }
      ]
    },
    download: {
      eyebrow: 'حمّل KOVANO BROWSER 2.0 الآن',
      title: 'جاهز خلال 30 ثانية. مجاني بالكامل.',
      subtitle: 'اختر التحميل المباشر لويندوز (.exe) بدون متجر، أو التثبيت بضغطة واحدة من متجر مايكروسوفت الرسمي.',
      winDirectTitle: 'مثبّت ويندوز المباشر',
      winDirectBadge: 'الإصدار 6.5.0 · 64-bit (.exe)',
      winDirectDesc: 'ملف تثبيت مباشر لويندوز 10 و 11 بدون الحاجة لمتجر مايكروسوفت أو صلاحيات مسؤول.',
      winDirectBtn: 'تحميل Setup.exe مباشرة',
      winDirectSpecs: ['ويندوز 10 و 11 (64-bit)', 'تثبيت سريع بدون صلاحيات Admin', 'يسجّل قارئ ملفات PDF تلقائياً'],
      smartScreenTip: 'ملاحظة: إذا ظهرت شاشة Windows SmartScreen للنسخة المباشرة، اضغط «معلومات إضافية / More info» ثم «التشغيل على أي حال» — أو ثبّته من متجر مايكروسوفت بدون أي تنبيه.',
      storeTitle: 'متجر مايكروسوفت الرسمي',
      storeBadge: 'موقّع من مايكروسوفت · بدون تحذيرات',
      storeDesc: 'نسخة موثّقة وموقّعة رقمياً من مايكروسوفت مع تحديثات تلقائية في الخلفية.',
      storeBtn: 'فتح في Microsoft Store',
      storeSpecs: ['معرّف المتجر: 9NXH124FLXFZ', 'تحديثات تلقائية مجانية', 'بدون أي تحذيرات SmartScreen'],
      macTitle: 'حواسيب الماك (macOS)',
      macBadge: 'قريباً',
      macDesc: 'نسخة macOS (.dmg) لأجهزة Apple Silicon (M1–M4) و Intel قيد التجهيز حالياً.',
      macBtn: 'أعلمني فور توفر نسخة الماك',
      macNotifySuccess: 'تم تسجيل اهتمامك! سنعلن عن نسخة macOS (.dmg) هنا فور إطلاقها.'
    },
    faq: {
      eyebrow: 'الأسئلة الشائعة',
      title: 'كل ما تريد معرفته.',
      items: [
        {
          q: 'هل متصفح Kovano Browser 2.0 مجاني بالكامل؟',
          a: 'نعم، جميع المميزات بما فيها Living Sky ودرع الخصوصية و Kovano Unpack و VideoPro و Kovano Drop مجانية 100% بدون أي اشتراكات.'
        },
        {
          q: 'هل يدعم تسجيل الدخول في Gmail و YouTube وإضافات Chrome؟',
          a: 'نعم 100%! لأنه مبني على محرك Chromium 161 C++ الكامل، فتسجيل الدخول في جوجل ويوتيوب وجميع إضافات متجر Chrome تعمل بشكل طبيعي تماماً.'
        },
        {
          q: 'هل يفتح ملفات PDF ويفك ضغط ملفات RAR و ZIP؟',
          a: 'نعم! يحتوي على قارئ PDF مدمج أصلياً مع تسجيله في ويندوز، بالإضافة إلى أداة Kovano Unpack لفك ضغط واستعراض وحذف ملفات .zip و .rar و .7z و .tar.gz بأمان من داخل المتصفح.'
        },
        {
          q: 'لماذا قد تظهر شاشة SmartScreen عند تحميل ملف .exe المباشر؟',
          a: 'تظهر شاشة SmartScreen تلقائياً في ويندوز للملفات الجديدة التي تُحمّل من خارج المتجر إلى أن تكتسب سمعة تحميل عالية. يمكنك الضغط على More info → Run anyway، أو التثبيت بضغطة واحدة من Microsoft Store بدون أي تنبيه.'
        },
        {
          q: 'متى ستتوفر نسخة حواسيب الماك (macOS)؟',
          a: 'نسخة ويندوز 10/11 متاحة الآن بالكامل (الإصدار 6.5.0)، ونسخة macOS (.dmg) لأجهزة Apple Silicon و Intel هي خطوتنا القادمة مباشرة.'
        }
      ]
    },
    footer: {
      tagline: 'صُمّم للسرعة، الخصوصية، وتجربة تصفح استثنائية.',
      rights: '© 2026 Kovano Browser. مبني على Chromium.',
      privacyNote: 'بدون تتبع · خصوصية محلية أولاً'
    }
  },

  de: {
    dir: 'ltr',
    langName: 'Deutsch',
    nav: {
      features: 'Funktionen',
      privacy: 'Datenschutz',
      compare: 'Vergleich',
      download: 'Download',
      faq: 'FAQ',
      cta: 'Kostenlos laden'
    },
    hero: {
      badge: 'Kovano Browser 2.0 · v6.5.0 · Chromium 161 C++',
      titleLine1: 'Der Browser, der sich',
      titleAccent: 'lebendig, privat und blitzschnell anfühlt.',
      subtitle:
        'Nativ kompiliert aus Chromium 161 C++ mit animiertem Living-Sky-Wetterheader, 0ms Werbe- & Tracker-Blocker, integriertem RAR/ZIP/7Z-Entpacker, VideoPro Audio-Engine und Phone ↔ PC Drop.',
      btnDirect: 'Für Windows laden (.exe)',
      btnStore: 'Im Microsoft Store',
      btnMacSoon: 'macOS Version — Bald verfügbar',
      macDetectedNote: 'Du nutzt macOS. Windows 10/11 ist jetzt verfügbar — macOS (.dmg) folgt als Nächstes.',
      trustItems: ['100% Kostenlos', 'Keine Telemetrie', 'Voller Chrome Web Store', 'Kein Admin nötig'],
      demoHint: 'Interaktive Vorschau — Teste Wetter, Suchmaschine oder Kovano Shield live:'
    },
    demo: {
      weatherLabel: 'Living Sky C++',
      weathers: [
        { id: 'rain', label: 'Regen', temp: '12°C' },
        { id: 'storm', label: 'Gewitter', temp: '9°C' },
        { id: 'snow', label: 'Schnee', temp: '-2°C' },
        { id: 'sunny', label: 'Sonnig', temp: '24°C' },
        { id: 'night', label: 'Sternennacht', temp: '14°C' }
      ],
      searchPlaceholder: 'Privat suchen oder URL eingeben...',
      shieldTitle: 'Kovano Shield aktiv',
      adsBlocked: 'Werbung blockiert',
      trackersCleaned: 'Tracking-Links bereinigt',
      sponsorsSkipped: 'YT-Sponsoren übersprungen'
    },
    features: {
      eyebrow: 'INTEGRIERTE SUPERKRÄFTE',
      title: 'Wofür du sonst 8 Programme brauchst — nativ integriert.',
      subtitle: 'Kein Ballast, keine Abos. Jedes Tool läuft lokal, sicher und blitzschnell auf deinem PC.',
      items: [
        {
          tag: 'NATIVE C++ UI',
          title: 'Kovano Living Sky',
          desc: 'Ein flüssiger 24fps C++-Wetterhimmel über Tab-Leiste, Toolbar und Lesezeichen — live synchronisiert mit deinem lokalen Wetter.',
          metric: '24fps · <1% CPU'
        },
        {
          tag: 'KEIN WINRAR NÖTIG',
          title: 'Kovano Unpack (RAR / ZIP / 7Z)',
          desc: 'Öffne, entpacke und lösche .zip, .rar, .7z und .tar.gz Archive direkt im Browser mit automatischem Download-Hinweis und Zip-Slip-Schutz.',
          metric: 'ZIP · RAR · 7Z · TAR'
        },
        {
          tag: 'MEDIA ENGINE',
          title: 'VideoPro + Soft-Resume Audio',
          desc: '400% Lautstärke-Booster, 5-Preset EQ, 4x Tempo, A-B Loop, PiP und sanftes Soft-Resume Fade-In ohne lauten Ton-Sprung nach Pause.',
          metric: '400% · 5-Band EQ'
        },
        {
          tag: 'SOFORT-TRANSFER',
          title: 'Kovano Drop (Handy ↔ PC)',
          desc: 'QR-Code scannen und Fotos, 4K-Videos & Dateien blitzschnell über 5G/4G oder WLAN zwischen Handy und PC übertragen.',
          metric: '5G + LAN WLAN'
        },
        {
          tag: 'AUGENSCHONEND',
          title: 'Nativer C++ Global Dark Mode',
          desc: 'Mit Chromiums Blink CIELAB-Engine werden helle Webseiten sauber abgedunkelt, ohne Bilder oder Farben zu verfälschen.',
          metric: 'CIELAB Nativ'
        },
        {
          tag: 'PRODUKTIVITÄT',
          title: 'KI-Panel, 3-Modi Screenshot & Tab Lock',
          desc: 'Integrierte KI-Seitenleiste, Multi-Monitor Bereichs- & Vollseiten-Screenshots, PIN-Tab-Sperre, Lesemodus und PDF-Reader.',
          metric: 'All-in-One'
        }
      ]
    },
    privacy: {
      eyebrow: 'DATENSCHUTZ AB WERK',
      title: 'Surfe frei, ohne im Netz verfolgt zu werden.',
      subtitle:
        'Telemetrie ist bereits beim Kompilieren deaktiviert, YouTube-Werbung & Sponsoren werden blockiert und Tracking-Parameter in 0ms entfernt.',
      urlBeforeLabel: 'Vorher (Tracking-Link)',
      urlAfterLabel: 'Nach Kovano C++ Cleaner (0ms)',
      pillars: [
        {
          title: 'C++ Anti-Tracking URL-Cleaner',
          desc: 'Entfernt fbclid, gclid, msclkid, utm_* und igshid automatisch, bevor die Seite überhaupt lädt.'
        },
        {
          title: '1-Klick Suchmaschinen-Wechsel',
          desc: 'Wechsle direkt auf der Startseite zwischen Google, DuckDuckGo (ohne Tracking) und Perplexity AI.'
        },
        {
          title: 'Keine Hintergrund-Telemetrie',
          desc: 'Alle lokalen Dienste sind strikt auf 127.0.0.1 beschränkt — inklusive 1-Klick Site Clean.'
        }
      ]
    },
    compare: {
      eyebrow: 'EHRLICHER VERGLEICH',
      title: 'Kovano Browser 2.0 im Vergleich.',
      subtitle: 'Volle Chromium 161 Kompatibilität mit exklusiven Funktionen ab Werk.',
      cols: ['Funktion', 'Kovano 2.0', 'Chrome', 'Edge', 'Brave'],
      rows: [
        { feature: 'Nativer C++ Living Sky Wetter-Header', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'Integrierter RAR / ZIP / 7Z Entpacker', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'YouTube Werbe- & SponsorBlock-Skipper', kovano: true, chrome: false, edge: false, brave: 'Nur Ads' },
        { feature: 'C++ Anti-Tracking URL-Bereinigung', kovano: true, chrome: false, edge: false, brave: true },
        { feature: 'VideoPro 400% Booster, EQ & Soft-Resume', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'Handy ↔ PC QR-Transfer (Kovano Drop)', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'Chrome Web Store & Google Login', kovano: true, chrome: true, edge: true, brave: true }
      ]
    },
    download: {
      eyebrow: 'KOVANO BROWSER 2.0 LADEN',
      title: 'In 30 Sekunden startklar. Komplett kostenlos.',
      subtitle: 'Wähle den direkten Windows-Installer (.exe) oder den offiziellen Microsoft Store mit automatischen Updates.',
      winDirectTitle: 'Windows Direkt-Installer',
      winDirectBadge: 'v6.5.0 · 64-bit (.exe)',
      winDirectDesc: 'Eigenständiger Installer für Windows 10 & 11 — ohne Admin-Rechte und ohne Microsoft-Konto.',
      winDirectBtn: 'Setup.exe herunterladen',
      winDirectSpecs: ['Windows 10 & 11 (x64)', 'Ohne Admin-Rechte installierbar', 'Inkl. PDF-Dateizuordnung'],
      smartScreenTip: 'Tipp: Falls Windows SmartScreen erscheint, klicke auf „Weitere Informationen“ → „Trotzdem ausführen“ — oder nutze den Microsoft Store.',
      storeTitle: 'Microsoft Store',
      storeBadge: 'Microsoft-signiert · Ohne Warnung',
      storeDesc: 'Offiziell von Microsoft verifiziert mit automatischen Updates im Hintergrund.',
      storeBtn: 'Im Microsoft Store öffnen',
      storeSpecs: ['Store-ID: 9NXH124FLXFZ', 'Automatische Updates', 'Keine SmartScreen-Meldung'],
      macTitle: 'macOS (Apple Silicon & Intel)',
      macBadge: 'Bald verfügbar',
      macDesc: 'Eine eigene macOS .dmg-Version für M1–M4 und Intel Macs ist in Vorbereitung.',
      macBtn: 'Bei Mac-Start benachrichtigen',
      macNotifySuccess: 'Gespeichert! Wir kündigen die macOS .dmg-Version direkt hier an.'
    },
    faq: {
      eyebrow: 'HÄUFIGE FRAGEN',
      title: 'Alles, was du wissen musst.',
      items: [
        {
          q: 'Ist Kovano Browser 2.0 wirklich kostenlos?',
          a: 'Ja, alle Funktionen wie Living Sky, Kovano Shield, Kovano Unpack, VideoPro und Kovano Drop sind zu 100% kostenlos.'
        },
        {
          q: 'Funktionieren Gmail, YouTube und Chrome-Erweiterungen?',
          a: 'Ja! Kovano basiert auf vollständigem Chromium 161 C++ — Google-Login, YouTube und der Chrome Web Store funktionieren nativ.'
        },
        {
          q: 'Kann Kovano PDF-Dateien öffnen und RAR/ZIP-Archive entpacken?',
          a: 'Ja, der Chromium PDF-Reader ist nativ integriert und mit Kovano Unpack entpackst du .zip, .rar, .7z und .tar.gz direkt im Browser.'
        },
        {
          q: 'Wann kommt Kovano für macOS?',
          a: 'Windows 10/11 ist heute live (v6.5.0). Die macOS .dmg-Version ist unser nächster Meilenstein.'
        }
      ]
    },
    footer: {
      tagline: 'Entwickelt für Tempo, Datenschutz und tägliche Freude.',
      rights: '© 2026 Kovano Browser. Basiert auf Chromium.',
      privacyNote: 'Keine Telemetrie · Lokaler Datenschutz'
    }
  },

  fr: {
    dir: 'ltr',
    langName: 'Français',
    nav: {
      features: 'Fonctions',
      privacy: 'Vie privée',
      compare: 'Comparer',
      download: 'Télécharger',
      faq: 'FAQ',
      cta: 'Télécharger'
    },
    hero: {
      badge: 'Kovano Browser 2.0 · v6.5.0 · Chromium 161 C++',
      titleLine1: 'Le navigateur',
      titleAccent: 'vivant, privé et ultra-rapide.',
      subtitle:
        'Compilé nativement depuis Chromium 161 C++ avec ciel météo animé Living Sky, bloqueur de pubs & traqueurs 0ms, extracteur RAR/ZIP/7Z intégré, moteur VideoPro et transfert Mobile ↔ PC.',
      btnDirect: 'Télécharger pour Windows (.exe)',
      btnStore: 'Sur Microsoft Store',
      btnMacSoon: 'Version macOS — Bientôt disponible',
      macDetectedNote: 'Vous visitez depuis macOS. Windows 10/11 est disponible — macOS (.dmg) arrive bientôt.',
      trustItems: ['100% Gratuit', 'Zéro Télémétrie', 'Extensions Chrome', 'Sans droits Admin'],
      demoHint: 'Aperçu interactif — Changez la météo, le moteur de recherche ou le bouclier en direct :'
    },
    demo: {
      weatherLabel: 'Living Sky C++',
      weathers: [
        { id: 'rain', label: 'Pluie', temp: '12°C' },
        { id: 'storm', label: 'Orage', temp: '9°C' },
        { id: 'snow', label: 'Neige', temp: '-2°C' },
        { id: 'sunny', label: 'Soleil', temp: '24°C' },
        { id: 'night', label: 'Nuit étoilée', temp: '14°C' }
      ],
      searchPlaceholder: 'Rechercher en privé ou saisir une URL...',
      shieldTitle: 'Kovano Shield actif',
      adsBlocked: 'Pubs bloquées',
      trackersCleaned: 'Liens nettoyés',
      sponsorsSkipped: 'Sponsors YT passés'
    },
    features: {
      eyebrow: 'SUPER-POUVOIRS INTÉGRÉS',
      title: 'Tout ce qui demandait 8 logiciels — intégré nativement.',
      subtitle: 'Sans lourdeur ni abonnement. Chaque outil tourne localement sur votre PC.',
      items: [
        {
          tag: 'INTERFACE C++ NATIVE',
          title: 'Kovano Living Sky',
          desc: 'Un ciel animé à 24 ips peint en C++ sur vos onglets et barres — synchronisé en direct avec votre météo locale.',
          metric: '24 ips · <1% CPU'
        },
        {
          tag: 'SANS WINRAR',
          title: 'Kovano Unpack (RAR / ZIP / 7Z)',
          desc: 'Prévisualisez, extrayez et supprimez vos archives .zip, .rar, .7z et .tar.gz directement dans Kovano avec protection Zip-Slip.',
          metric: 'ZIP · RAR · 7Z · TAR'
        },
        {
          tag: 'MOTEUR MÉDIA',
          title: 'VideoPro + Reprise Audio Douce',
          desc: 'Amplification 400%, égaliseur 5 profils, vitesse 4x, boucle A-B, PiP et fondu doux à la reprise pour éviter les pics sonores.',
          metric: '400% · EQ 5 profils'
        },
        {
          tag: 'TRANSFERT INSTANTANÉ',
          title: 'Kovano Drop (Mobile ↔ PC)',
          desc: 'Scannez un QR code pour envoyer photos, vidéos 4K et fichiers entre smartphone et PC en 5G/4G ou Wi-Fi local.',
          metric: '5G + Wi-Fi LAN'
        },
        {
          tag: 'CONFORT VISUEL',
          title: 'Mode Sombre Global C++',
          desc: 'Propulsé par le moteur Blink CIELAB de Chromium pour un mode sombre élégant sans dénaturer les images.',
          metric: 'CIELAB Natif'
        },
        {
          tag: 'PRODUCTIVITÉ',
          title: 'Panneau IA, Capture 3-Modes & Verrouillage',
          desc: 'Panneau latéral IA, captures multi-écrans et page entière, verrouillage d’onglet par PIN, mode Lecture et lecteur PDF.',
          metric: 'Tout-en-un'
        }
      ]
    },
    privacy: {
      eyebrow: 'VIE PRIVÉE PAR CONCEPTION',
      title: 'Naviguez sans être pisté d’un site à l’autre.',
      subtitle:
        'Télémétrie désactivée à la compilation, pubs & sponsors YouTube bloqués et paramètres espions supprimés en 0ms.',
      urlBeforeLabel: 'Avant (Lien pisté)',
      urlAfterLabel: 'Après Kovano C++ Cleaner (0ms)',
      pillars: [
        {
          title: 'Nettoyeur d’URL Anti-Pistage C++',
          desc: 'Supprime automatiquement fbclid, gclid, msclkid, utm_* et igshid avant même le chargement de la page.'
        },
        {
          title: 'Moteur de Recherche Privé en 1 Clic',
          desc: 'Passez instantanément de Google à DuckDuckGo (zéro pistage) ou Perplexity AI depuis la page d’accueil.'
        },
        {
          title: 'Zéro Télémétrie en Arrière-Plan',
          desc: 'Services locaux strictement verrouillés sur 127.0.0.1 et nettoyage complet d’un site en un clic.'
        }
      ]
    },
    compare: {
      eyebrow: 'COMPARAISON HONNÊTE',
      title: 'Comment Kovano 2.0 se démarque.',
      subtitle: 'Compatibilité complète Chromium 161 avec des fonctions exclusives intégrées.',
      cols: ['Fonctionnalité', 'Kovano 2.0', 'Chrome', 'Edge', 'Brave'],
      rows: [
        { feature: 'En-tête météo animé C++ (Living Sky)', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'Extracteur RAR / ZIP / 7Z intégré (Unpack)', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'Bloqueur Pubs YouTube + SponsorBlock', kovano: true, chrome: false, edge: false, brave: 'Pubs seules' },
        { feature: 'Nettoyeur d’URL Anti-Pistage C++', kovano: true, chrome: false, edge: false, brave: true },
        { feature: 'VideoPro 400%, EQ & Reprise Audio Douce', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'Transfert QR Mobile ↔ PC (Kovano Drop)', kovano: true, chrome: false, edge: false, brave: false },
        { feature: 'Chrome Web Store & Connexion Google', kovano: true, chrome: true, edge: true, brave: true }
      ]
    },
    download: {
      eyebrow: 'OBTENIR KOVANO BROWSER 2.0',
      title: 'Prêt en 30 secondes. Totalement gratuit.',
      subtitle: 'Choisissez l’installateur direct Windows (.exe) ou le Microsoft Store officiel avec mises à jour automatiques.',
      winDirectTitle: 'Installateur Direct Windows',
      winDirectBadge: 'v6.5.0 · 64-bit (.exe)',
      winDirectDesc: 'Installateur autonome pour Windows 10 & 11, sans compte Microsoft ni droits administrateur.',
      winDirectBtn: 'Télécharger Setup.exe',
      winDirectSpecs: ['Windows 10 & 11 (x64)', 'Installation sans droits Admin', 'Association .pdf incluse'],
      smartScreenTip: 'Astuce : Si Windows SmartScreen apparaît, cliquez sur « Informations complémentaires » → « Exécuter quand même », ou utilisez le Microsoft Store.',
      storeTitle: 'Microsoft Store',
      storeBadge: 'Signé Microsoft · Zéro Alerte',
      storeDesc: 'Signé numériquement et vérifié par Microsoft avec mises à jour silencieuses automatiques.',
      storeBtn: 'Ouvrir Microsoft Store',
      storeSpecs: ['ID Store : 9NXH124FLXFZ', 'Mises à jour automatiques', 'Aucune alerte SmartScreen'],
      macTitle: 'macOS (Apple Silicon & Intel)',
      macBadge: 'Bientôt disponible',
      macDesc: 'Une version macOS (.dmg) pour Mac M1–M4 et Intel est actuellement en préparation.',
      macBtn: 'Me prévenir pour Mac',
      macNotifySuccess: 'Enregistré ! Nous annoncerons la sortie macOS (.dmg) ici même.'
    },
    faq: {
      eyebrow: 'QUESTIONS FRÉQUENTES',
      title: 'Tout ce qu’il faut savoir.',
      items: [
        {
          q: 'Kovano Browser 2.0 est-il vraiment gratuit ?',
          a: 'Oui, toutes les fonctionnalités sont 100% gratuites, sans abonnement.'
        },
        {
          q: 'Puis-je utiliser Gmail, YouTube et les extensions Chrome ?',
          a: 'Oui ! Kovano est basé sur Chromium 161 C++ complet : connexion Google, YouTube et Chrome Web Store fonctionnent nativement.'
        },
        {
          q: 'Kovano ouvre-t-il les PDF et extrait-il les fichiers RAR / ZIP ?',
          a: 'Oui, lecteur PDF natif intégré et extracteur Kovano Unpack pour .zip, .rar, .7z et .tar.gz directement dans le navigateur.'
        },
        {
          q: 'Quand sortira la version macOS ?',
          a: 'Windows 10/11 est disponible dès aujourd’hui (v6.5.0). La version macOS (.dmg) est notre prochaine étape.'
        }
      ]
    },
    footer: {
      tagline: 'Conçu pour la vitesse, la vie privée et le plaisir au quotidien.',
      rights: '© 2026 Kovano Browser. Propulsé par Chromium.',
      privacyNote: 'Zéro télémétrie · Confidentialité locale'
    }
  }
};

export type Localized = { en: string; fa: string };

export interface HelpEntry {
  id: string;
  title: Localized;
  body: Localized;
}

export const HELP_GUIDE: HelpEntry[] = [
  {
    id: 'start',
    title: { en: 'Start on the home screen', fa: 'از صفحهٔ خانه شروع کن' },
    body: {
      en: 'Home has three choices: Explore (body to DNA), Missions (guided paths) and Library (quizzes, flashcards, glossary, Free Lab, gallery, help and settings). You can switch between Persian and English from the top bar at any time.',
      fa: 'خانه سه گزینه دارد: کاوش (بدن تا DNA)، مأموریت‌ها (مسیرهای راهنما) و کتابخانه (آزمون‌ها، کارت‌ها، واژه‌نامه، آزمایشگاه آزاد، گالری، راهنما و تنظیمات). هر زمان می‌توانی از نوار بالا میان فارسی و انگلیسی جابه‌جا شوی.',
    },
  },
  {
    id: 'explore',
    title: { en: 'Explore the zoom journey', fa: 'سفر کاوش را ببین' },
    body: {
      en: "Inside Explore, the Body atlas shows the 3D body plus a Tissue lab, Cell, DNA, Genetics, Physiology, Ecology, Evolution, Micro and Plant labs. A floating first journey walks from body to heart, cell and DNA. Graphics, particles and quality tiers adapt to weak devices; expert depth opens under 'Tell me more'. Every screen carries an honesty label explaining how far to trust a claim.",
      fa: 'در کاوش، اطلس بدن بدن سه‌بعدی و آزمایشگاه بافت را نشان می‌دهد و زبانه‌های دیگر آزمایشگاه‌های سلول، DNA، ژنتیک، فیزیولوژی، بوم‌شناسی، تکامل، میکروب و گیاه را باز می‌کنند. سفر نخست شناور از بدن تا قلب، سلول و DNA همراهی می‌کند. گرافیک، ذرات و سطوح کیفیت با دستگاه‌های ضعیف سازگار می‌شوند و عمق تخصصی زیر «بیشتر بگو» باز می‌شود. هر صفحه برچسب صداقت دارد که می‌گوید تا چه اندازه به آن ادعا اعتماد کنی.',
    },
  },
  {
    id: 'missions',
    title: { en: 'Learn with missions', fa: 'با مأموریت‌ها یاد بگیر' },
    body: {
      en: 'Pick Curious Kid, School or Deep Diver. Each mission lists objectives, reveals hints one tier at a time, and awards XP and badges when completed. Progress saves on this device; resume from the same card anytime.',
      fa: 'کودک کنجکاو، مدرسه یا کاوشگر ژرف را انتخاب کن. هر مأموریت هدف‌ها را نشان می‌دهد، راهنماها را یکی‌یکی آشکار می‌کند و در پایان امتیاز و نشان می‌دهد. پیشرفت روی همین دستگاه ذخیره می‌شود؛ هر وقت خواستی ادامه بده.',
    },
  },
  {
    id: 'library',
    title: { en: 'Practice and create in the Library', fa: 'در کتابخانه تمرین و ساختن' },
    body: {
      en: 'Library holds Quizzes (quick 5, topic test, optional timed exam), Flashcards with spaced repetition, Glossary, Free Lab scenes saved to Gallery, Creator corner and Settings. All work stays local and offline.',
      fa: 'کتابخانه شامل آزمون‌ها (پنج سریع، آزمون موضوعی، امتحان زمان‌دار اختیاری)، کارت‌های مرور فاصله‌دار، واژه‌نامه، صحنه‌های آزمایشگاه آزاد در گالری، گوشهٔ سازنده و تنظیمات است. همه چیز محلی و آفلاین می‌ماند.',
    },
  },
  {
    id: 'access',
    title: { en: 'Accessibility and weak devices', fa: 'دسترس‌پذیری و دستگاه‌های ضعیف' },
    body: {
      en: 'Settings offer reduce motion, high contrast, larger text, colorblind-safe palette, quality tiers and Persian numerals. On weak devices choose a lower tier or Auto; the 3D view degrades before frame rate does and falls back to a 2D body map when WebGL is unavailable.',
      fa: 'تنظیمات گزینه‌های کاهش حرکت، کنتراست بالا، متن بزرگ‌تر، پالت مناسب کوررنگی، سطح کیفیت و ارقام فارسی را دارد. روی دستگاه ضعیف سطح پایین‌تر یا خودکار را انتخاب کن؛ نمای سه‌بعدی پیش از افت نرخ فریم ساده می‌شود و اگر WebGL نبود نقشهٔ دوبعدی بدن نمایش داده می‌شود.',
    },
  },
];

export const HELP_FAQ: HelpEntry[] = [
  {
    id: 'account',
    title: { en: 'Do I need an account or internet?', fa: 'آیا حساب کاربری یا اینترنت لازم است؟' },
    body: {
      en: 'No. Biovia runs fully in the browser or desktop shell, stores progress locally, and the web version caches its shell for offline use after the first load.',
      fa: 'نه. بیوویا کاملاً در مرورگر یا پوستهٔ دسکتاپ اجرا می‌شود، پیشرفت را محلی نگه می‌دارد و نسخهٔ وب پس از نخستین بارگذاری پوسته‌اش را برای استفادهٔ آفلاین ذخیره می‌کند.',
    },
  },
  {
    id: 'science',
    title: { en: 'How accurate is the science?', fa: 'علم چقدر دقیق است؟' },
    body: {
      en: 'Content is data with a source note and one of six honesty labels: Verified fact, Simplification, Illustrative, Estimate, Not medical advice, Planned. Toy simulators are labelled as toys; nothing is personal medical advice.',
      fa: 'محتوا داده است همراه منبع و یکی از شش برچسب صداقت: دانستهٔ تأییدشده، ساده‌سازی، تصویری، تخمین، توصیهٔ پزشکی نیست، برنامه‌ریزی‌شده. شبیه‌سازها اسباب‌بازی برچسب‌خورده‌اند؛ هیچ چیز توصیهٔ پزشکی شخصی نیست.',
    },
  },
  {
    id: 'languages',
    title: { en: 'Is Persian complete?', fa: 'آیا فارسی کامل است؟' },
    body: {
      en: 'Yes. Every interface string exists in both fa and en with a CI parity test, and the layout mirrors to RTL. Scientific terms keep the English term on first use where helpful.',
      fa: 'بله. هر رشتهٔ رابط در هر دو fa و en هست و آزمون تطابق در CI آن را می‌سنجد و چیدمان به راست‌به‌چپ آینه می‌شود. اصطلاح‌های علمی در نخستین کاربرد معادل انگلیسی را هم نشان می‌دهند.',
    },
  },
];

export const HELP_TROUBLESHOOTING: HelpEntry[] = [
  {
    id: 'webgl',
    title: { en: 'The 3D body does not appear', fa: 'بدن سه‌بعدی نمایش داده نمی‌شود' },
    body: {
      en: 'Your browser or device may not support WebGL. Biovia automatically shows a 2D body explanation instead. You can also lower Quality in Settings to Potato or Low.',
      fa: 'شاید مرورگر یا دستگاه تو WebGL را پشتیبانی نکند. بیوویا به‌جای آن توضیح دوبعدی بدن را نشان می‌دهد. می‌توانی سطح کیفیت را در تنظیمات به سیب‌زمینی یا پایین تغییر دهی.',
    },
  },
  {
    id: 'storage',
    title: { en: 'My progress or scenes disappeared', fa: 'پیشرفت یا صحنه‌هایم ناپدید شد' },
    body: {
      en: 'Progress lives in local storage. Private browsing or clearing site data removes it. Corrupt entries are backed up under a :backup key and reset to defaults; export Free Lab scenes as JSON before clearing data.',
      fa: 'پیشرفت در حافظهٔ محلی است. مرور خصوصی یا پاک‌کردن دادهٔ سایت آن را حذف می‌کند. دادهٔ خراب زیر کلید :backup پشتیبان و به پیش‌فرض بازنشانی می‌شود؛ پیش از پاک‌کردن داده، صحنه‌های آزمایشگاه آزاد را به JSON صادر کن.',
    },
  },
  {
    id: 'offline',
    title: {
      en: 'Offline reload shows an old or missing page',
      fa: 'بارگذاری آفلاین صفحهٔ قدیمی یا نیامده نشان می‌دهد',
    },
    body: {
      en: 'Load the web app once online so the service worker caches the shell. If a new release changed the cache version, reconnect once and reload.',
      fa: 'نسخهٔ وب را یک بار آنلاین باز کن تا سرویس‌ورکر پوسته را ذخیره کند. اگر نسخهٔ تازه شمارهٔ کش را عوض کرده، یک بار آنلاین شو و دوباره بارگذاری کن.',
    },
  },
];

export const RELEASE_NOTES_2_0 = {
  version: '2.0.0',
  date: '2026-12-24',
  summary: {
    en: 'Graphics-first v2 update: procedural PBR materials, cinematic lighting, optional post-processing, GPU-instanced particles, living scenes at every scale, spacious canvas-dominant UI with animated micro-interactions, deeper sourced biology hidden until needed, full FA/EN parity and accessibility options.',
    fa: 'به‌روزرسانی گرافیکی v2: مواد PBR رویه‌ای، نورپردازی سینمایی، پس‌پردازش اختیاری، ذرات نمونه‌سازی‌شده روی GPU، صحنه‌های زنده در همهٔ مقیاس‌ها، رابط جادار با بوم غالب و ریزتعامل‌های متحرک، عمق زیستی بیشتر منبع‌دار و پنهان تا زمان نیاز، تطابق کامل فارسی/انگلیسی و گزینه‌های دسترس‌پذیری.',
  },
  verified: {
    en: 'Stages 40–69 built with tests, screenshots, perf gates and green CI; adaptive quality tiers potato–ultra, pause when hidden/off-screen, lazy routes, 18/18 atlas expert layers, 5 tissue scenes, 51 glossary terms, 319 quiz questions, 30 missions and full FA/EN key parity.',
    fa: 'مرحله‌های ۴۰ تا ۶۹ با آزمون، تصویر، دروازهٔ کارایی و CI سبز ساخته شد؛ سطوح کیفیت تطبیقی potato تا ultra، توقف هنگام پنهان‌شدن/خارج از صفحه، مسیرهای تنبل، ۱۸ از ۱۸ لایهٔ تخصصی اطلس، ۵ صحنهٔ بافت، ۵۱ واژهٔ واژه‌نامه، ۳۱۹ پرسش آزمون، ۳۰ مأموریت و تطابق کامل کلیدهای فارسی/انگلیسی.',
  },
  simplified: {
    en: '3D body/organs are procedural and illustrative, not a licensed medical atlas; skin SSS is a rim-shell approximation and reflections use an environment probe; SVG/DOM labs are animated illustrations; simulations are labelled teaching toys.',
    fa: 'بدن/اندام‌های سه‌بعدی رویه‌ای و تصویری‌اند، نه اطلس پزشکی دارای مجوز؛ SSS پوست تقریب پوستهٔ لبه‌ای است و بازتاب‌ها با پروب محیط کار می‌کنند؛ آزمایشگاه‌های SVG/DOM تصویرسازی متحرک‌اند؛ شبیه‌سازها اسباب‌بازی آموزشی برچسب‌خورده‌اند.',
  },
  limits: {
    en: 'Desktop installers are built unsigned on GitHub Actions unless signing certificates are supplied and are not signed here; real-GPU/device FPS, human screen-reader pass and independent biology review remain open gaps. See docs/release-notes-2.0.0.md.',
    fa: 'بسته‌های دسکتاپ روی GitHub Actions بدون امضا ساخته می‌شوند مگر گواهی امضا فراهم شود و اینجا امضا نشده‌اند؛ FPS روی GPU واقعی/دستگاه، آزمون انسانی صفحه‌خوان و بازبینی مستقل علوم هنوز باز است. docs/release-notes-2.0.0.md را ببین.',
  },
};

export const RELEASE_NOTES_1_0 = {
  version: '1.0.0',
  date: '2026-12-23',
  summary: {
    en: 'First complete release: one continuous body-to-DNA journey with sourced content, honesty labels, bilingual FA/EN UI, missions, quizzes, spaced repetition, evolution, microbiology, plant biology, Free Lab, glossary, global search, offline shell and accessibility options.',
    fa: 'نخستین نسخهٔ کامل: یک سفر پیوسته از بدن تا DNA با محتوای منبع‌دار، برچسب‌های صداقت، رابط دوزبانهٔ فارسی/انگلیسی، مأموریت‌ها، آزمون‌ها، مرور فاصله‌دار، تکامل، میکروبیولوژی، گیاه‌شناسی، آزمایشگاه آزاد، واژه‌نامه، جست‌وجوی سراسری، پوستهٔ آفلاین و گزینه‌های دسترس‌پذیری.',
  },
  verified: {
    en: 'All 40 stages (00–39) built with tests, screenshots, stage reports and green CI; i18n key parity; content schema validation; offline shell; budgets for entry JS, 3D chunk and CSS.',
    fa: 'همهٔ ۴۰ مرحله (۰۰ تا ۳۹) با آزمون، تصویر، گزارش مرحله و CI سبز ساخته شد؛ تطابق کلیدهای ترجمه؛ اعتبارسنجی طرح‌وارهٔ محتوا؛ پوستهٔ آفلاین؛ بودجه برای JS ورودی، بستهٔ سه‌بعدی و CSS.',
  },
  simplified: {
    en: 'Simulation models (selection, drift, photosynthesis, microbiome, resistance, resistance charts, ecosystems) are labelled teaching toys, not research predictions; 3D body geometry is procedural and illustrative.',
    fa: 'مدل‌های شبیه‌سازی (انتخاب، رانش، فتوسنتز، میکروبیوم، مقاومت، نمودارها، بوم‌سازگان) اسباب‌بازی آموزشی برچسب‌خورده‌اند، نه پیش‌بینی پژوهشی؛ هندسهٔ سه‌بعدی بدن رویه‌ای و تصویری است.',
  },
  limits: {
    en: 'Desktop installers (Windows/macOS/Linux) are configured in Tauri but were not built or signed in this environment (no Rust toolchain/signing certificates); real low-end hardware FPS and human science review remain open; desktop artifacts are clearly unsigned when built.',
    fa: 'بسته‌های دسکتاپ (ویندوز/مک/لینوکس) در Tauri پیکربندی شده‌اند اما در این محیط ساخته یا امضا نشده‌اند (نبود زنجیره‌ابزار Rust/گواهی امضا)؛ FPS روی سخت‌افزار واقعی ضعیف و بازبینی انسانی علوم هنوز باز است؛ بسته‌های دسکتاپ هنگام ساخت صراحتاً بدون امضا برچسب می‌خورند.',
  },
};

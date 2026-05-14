// ============================================================
//  JoLearn — i18n (UI Locale)
//  Supported: 'en' | 'ar'
// ============================================================

const I18n = (() => {

  const strings = {
    en: {
      // App
      tagline:        'Learn • Play • Grow',
      letsLearn:      "⭐ Let's learn today! ⭐",
      loading:        'Loading…',

      // Subjects
      english:        'English',
      englishSub:     'ABC',
      arabic:         'Arabic',
      arabicSub:      'أ ب ت',
      math:           'Math',
      mathSub:        '1 2 3',

      // Subject screen
      chooseSection:  'Choose a section!',

      // Sections
      read:           'Read',
      circle:         'Circle',
      match:          'Match',

      // Read
      tapToHear:      '👆 Tap to hear!',

      // Circle
      whichLetter:    'Which letter? 👆',
      whichNumber:    'Which number? 👆',

      // Match
      matchTitle:     '🔗 Match!',
      matchHint:      'Tap a letter, then tap its picture!',
      matchHintMath:  'Tap a number, then tap its stars!',

      // Complete
      wellDone:       'Well Done!',
      score:          'Score',
      playAgain:      'Play Again',
      menu:           'Menu 🏠',

      // Nav
      back:           '← Back',

      // PWA
      offline:        "📶 You're offline — JoLearn still works! 🎉",
      backOnline:     '✅ Back online!',
      updateReady:    '🆕 New version ready!',
      reload:         'Reload',
      installTitle:   'Install JoLearn 🎓',
      installDesc:    'Play offline anytime — no app store needed!',
      installYes:     '⚡ Install',
      installNo:      'Not now',
      iosHint:        '📲 <strong>Install JoLearn:</strong><br>Tap <strong>Share</strong> ⎙ then <strong>"Add to Home Screen"</strong> to play offline!',

      // Lang toggle
      langBtn:        'عربي 🌐',

      // Theme toggle
      themeDark:      '🌙',
      themeLight:     '☀️',
    },

    ar: {
      // App
      tagline:        'تعلّم • العب • انمُ',
      letsLearn:      '⭐ هيا نتعلّم اليوم! ⭐',
      loading:        'جارٍ التحميل…',

      // Subjects
      english:        'الإنجليزية',
      englishSub:     'ABC',
      arabic:         'العربية',
      arabicSub:      'أ ب ت',
      math:           'الرياضيات',
      mathSub:        '١ ٢ ٣',

      // Subject screen
      chooseSection:  '!اختر قسماً',

      // Sections
      read:           'اقرأ',
      circle:         'دائرة',
      match:          'طابق',

      // Read
      tapToHear:      '!👆 اضغط للاستماع',

      // Circle
      whichLetter:    '👆 أيّ حرف؟',
      whichNumber:    '👆 أيّ رقم؟',

      // Match
      matchTitle:     '!🔗 طابق',
      matchHint:      '!اضغط حرفاً ثم اضغط صورته',
      matchHintMath:  '!اضغط رقماً ثم اضغط نجومه',

      // Complete
      wellDone:       '!أحسنت',
      score:          'النتيجة',
      playAgain:      'العب مجدداً',
      menu:           '🏠 القائمة',

      // Nav
      back:           '→ رجوع',

      // PWA
      offline:        '📶 أنت غير متصل — JoLearn لا يزال يعمل! 🎉',
      backOnline:     '✅ عدت للاتصال!',
      updateReady:    '!🆕 إصدار جديد جاهز',
      reload:         'تحديث',
      installTitle:   '🎓 ثبّت JoLearn',
      installDesc:    '!العب بدون إنترنت — بدون متجر تطبيقات',
      installYes:     '⚡ تثبيت',
      installNo:      'ليس الآن',
      iosHint:        '📲 <strong>ثبّت JoLearn:</strong><br>اضغط <strong>مشاركة</strong> ⎙ ثم <strong>"أضف للشاشة الرئيسية"</strong>',

      // Lang toggle
      langBtn:        'English 🌐',

      // Theme toggle
      themeDark:      '🌙',
      themeLight:     '☀️',
    }
  };

  // ── State ──────────────────────────────────────────────
  let current = localStorage.getItem('jolearn-lang') || 'en';

  function t(key) {
    return strings[current][key] ?? strings['en'][key] ?? key;
  }

  function toggle() {
    current = current === 'en' ? 'ar' : 'en';
    localStorage.setItem('jolearn-lang', current);
    applyDir();
  }

  function setLang(lang) {
    current = lang;
    localStorage.setItem('jolearn-lang', lang);
    applyDir();
  }

  function getLang() { return current; }
  function isRTL()   { return current === 'ar'; }

  function applyDir() {
    document.documentElement.lang = current;
    document.documentElement.dir  = current === 'ar' ? 'rtl' : 'ltr';
  }

  // Run on load
  applyDir();

  return { t, toggle, setLang, getLang, isRTL };
})();

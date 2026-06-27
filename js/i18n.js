// ============================================================
//  JoLearn — i18n  (AR / EN)
// ============================================================
const I18n = (() => {
  const strings = {
    en: {
      tagline:'Learn • Play • Grow', letsLearn:'⭐ Let\'s learn today! ⭐', loading:'Loading…',
      english:'English', englishSub:'ABC', arabic:'Arabic', arabicSub:'أ ب ت',
      math:'Math', mathSub:'1 2 3', chooseSection:'Choose a section!',
      read:'Read', circle:'Circle', match:'Match',
      tapToHear:'👆 Tap to hear!', whichLetter:'Which letter? 👆', whichNumber:'Which number? 👆',
      matchTitle:'🔗 Match!', matchHint:'Tap a letter, then its picture!',
      matchHintMath:'Tap a number, then its stars!',
      wellDone:'Well Done!', score:'Score', playAgain:'Play Again', menu:'Menu 🏠',
      back:'← Back',
      offline:'📶 Offline — JoLearn still works! 🎉', backOnline:'✅ Back online!',
      updateReady:'🆕 New version ready!', reload:'Reload',
      installTitle:'Install JoLearn 🎓', installDesc:'Play offline — no app store needed!',
      installYes:'⚡ Install', installNo:'Not now',
      iosHint:'📲 <strong>Install JoLearn:</strong><br>Tap <strong>Share</strong> ⎙ then <strong>"Add to Home Screen"</strong>',
      langBtn:'عربي 🌐', themeDark:'🌙', themeLight:'☀️',
    },
    ar: {
      tagline:'تعلّم • العب • انمُ', letsLearn:'⭐ هيا نتعلّم اليوم! ⭐', loading:'جارٍ التحميل…',
      english:'الإنجليزية', englishSub:'ABC', arabic:'العربية', arabicSub:'أ ب ت',
      math:'الرياضيات', mathSub:'١ ٢ ٣', chooseSection:'!اختر قسماً',
      read:'اقرأ', circle:'دائرة', match:'طابق',
      tapToHear:'!👆 اضغط للاستماع', whichLetter:'👆 أيّ حرف؟', whichNumber:'👆 أيّ رقم؟',
      matchTitle:'!🔗 طابق', matchHint:'!اضغط حرفاً ثم صورته',
      matchHintMath:'!اضغط رقماً ثم نجومه',
      wellDone:'!أحسنت', score:'النتيجة', playAgain:'العب مجدداً', menu:'🏠 القائمة',
      back:'→ رجوع',
      offline:'📶 أنت غير متصل — JoLearn يعمل! 🎉', backOnline:'✅ عدت للاتصال!',
      updateReady:'!🆕 إصدار جديد جاهز', reload:'تحديث',
      installTitle:'🎓 ثبّت JoLearn', installDesc:'!العب بدون إنترنت',
      installYes:'⚡ تثبيت', installNo:'ليس الآن',
      iosHint:'📲 <strong>ثبّت JoLearn:</strong><br>اضغط <strong>مشاركة</strong> ⎙ ثم <strong>"أضف للشاشة الرئيسية"</strong>',
      langBtn:'English 🌐', themeDark:'🌙', themeLight:'☀️',
    }
  };
  let current = localStorage.getItem('jolearn-lang') || 'en';
  function t(key) { return strings[current][key] ?? strings.en[key] ?? key; }
  function toggle() { current = current==='en'?'ar':'en'; localStorage.setItem('jolearn-lang',current); applyDir(); }
  function getLang() { return current; }
  function isRTL()   { return current==='ar'; }
  function applyDir() {
    document.documentElement.lang = current;
    document.documentElement.dir  = current==='ar'?'rtl':'ltr';
  }
  applyDir();
  return { t, toggle, getLang, isRTL };
})();

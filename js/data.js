// ============================================================
//  JoLearn — Game Data
// ============================================================

const GameData = {

    // ── Arabic letters ──────────────────────────────────────
    arabicLettersMap: {
        "أ": "alif", "ب": "ba", "ت": "ta", "ث": "tha",
        "ج": "jiim", "ح": "hha", "خ": "kha", "د": "daal",
        "ذ": "thaal", "ر": "ra", "ز": "zay", "س": "siin",
        "ش": "shiin", "ص": "saad", "ض": "daad", "ط": "taa",
        "ظ": "thaa", "ع": "ayn", "غ": "ghayn", "ف": "fa",
        "ق": "qaf", "ك": "kaf", "ل": "lam", "م": "miim",
        "ن": "nuun", "هـ": "ha", "و": "waw", "ي": "ya"
    },

    // ── Arabic letter → word (toddler words) ────────────────
    arabicLetterWordDatabase: {
        "أ": "أسد", "ب": "بطة", "ت": "تفاح", "ث": "ثعلب",
        "ج": "جمل", "ح": "حصان", "خ": "خبز", "د": "دلو",
        "ذ": "ذئب", "ر": "رأس", "ز": "زهرة", "س": "سمكة",
        "ش": "شجرة", "ص": "صقر", "ض": "ضفدع", "ط": "طاووس",
        "ظ": "ظرف", "ع": "عنب", "غ": "غزال", "ف": "فيل",
        "ق": "قلم", "ك": "كتاب", "ل": "ليمون", "م": "موز",
        "ن": "نار", "هـ": "هدهد", "و": "وردة", "ي": "يمامة"
    },

    // ── Arabic word → emoji ──────────────────────────────────
    arabicWordEmoji: {
        "أسد": "🦁", "بطة": "🦆", "تفاح": "🍎", "ثعلب": "🦊",
        "جمل": "🐪", "حصان": "🐴", "خبز": "🍞", "دلو": "🪣",
        "ذئب": "🐺", "رأس": "😊", "زهرة": "🌸", "سمكة": "🐟",
        "شجرة": "🌳", "صقر": "🦅", "ضفدع": "🐸", "طاووس": "🦚",
        "ظرف": "✉️", "عنب": "🍇", "غزال": "🦌", "فيل": "🐘",
        "قلم": "✏️", "كتاب": "📚", "ليمون": "🍋", "موز": "🍌",
        "نار": "🔥", "هدهد": "🐦", "وردة": "🌹", "يمامة": "🕊️"
    },

    // ── English letters ──────────────────────────────────────
    englishLetterWordDatabase: {
        "A": "Apple", "B": "Ball", "C": "Cat", "D": "Dog",
        "E": "Egg", "F": "Fish", "G": "Goat", "H": "Hat",
        "I": "Igloo", "J": "Juice", "K": "Kite", "L": "Lion",
        "M": "Milk", "N": "Nest", "O": "Orange", "P": "Pig",
        "Q": "Queen", "R": "Rabbit", "S": "Sun", "T": "Tiger",
        "U": "Umbrella", "V": "Van", "W": "Wolf", "X": "Xylophone",
        "Y": "Yak", "Z": "Zebra"
    },

    // ── English word → emoji ─────────────────────────────────
    englishWordEmoji: {
        "Apple": "🍎", "Ball": "⚽", "Cat": "🐱", "Dog": "🐶",
        "Egg": "🥚", "Fish": "🐟", "Goat": "🐐", "Hat": "🎩",
        "Igloo": "🏔️", "Juice": "🧃", "Kite": "🪁", "Lion": "🦁",
        "Milk": "🥛", "Nest": "🪺", "Orange": "🍊", "Pig": "🐷",
        "Queen": "👑", "Rabbit": "🐰", "Sun": "☀️", "Tiger": "🐯",
        "Umbrella": "☂️", "Van": "🚐", "Wolf": "🐺", "Xylophone": "🎵",
        "Yak": "🐄", "Zebra": "🦓"
    },

    // ── Numbers ──────────────────────────────────────────────
    numberEmojiDatabase: {
        1: "⭐", 2: "⭐⭐", 3: "⭐⭐⭐", 4: "⭐⭐⭐⭐", 5: "⭐⭐⭐⭐⭐",
        6: "⭐⭐⭐\n⭐⭐⭐", 7: "⭐⭐⭐⭐\n⭐⭐⭐",
        8: "⭐⭐⭐⭐\n⭐⭐⭐⭐", 9: "⭐⭐⭐⭐⭐\n⭐⭐⭐⭐",
        10: "⭐⭐⭐⭐⭐\n⭐⭐⭐⭐⭐"
    },

    numberWords: {
        1: "One", 2: "Two", 3: "Three", 4: "Four", 5: "Five",
        6: "Six", 7: "Seven", 8: "Eight", 9: "Nine", 10: "Ten"
    },

  // ── Helpers ──────────────────────────────────────────────
  get arabicLetters() { return Object.keys(this.arabicLettersMap); },
  get arabicLetterNames() { return Object.values(this.arabicLettersMap); },
  get englishLetters() { return Object.keys(this.englishLetterWordDatabase); },
  get numbers() { return Object.keys(this.numberEmojiDatabase).map(Number); },

  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  pickRandom(arr, n) {
    return this.shuffle(arr).slice(0, n);
  }
};

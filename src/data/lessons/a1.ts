import { Lesson } from "@/types";

export const LESSONS_A1: Lesson[] = [
  {
    id: "lesson-a1-01",
    number: 1,
    level: "A1",
    topic: "Alphabet, Pronunciation & Greetings",
    title: "The German Alphabet, Umlauts & Everyday Greetings",
    estimatedMinutes: 10,
    intro:
      "Start your German journey with clear pronunciation rules, the special characters ä, ö, ü, ß, and polite greetings for every time of day.",
    explanation: [
      "German uses the 26 standard Latin letters plus three umlauts (Ä/ä, Ö/ö, Ü/ü) and the Eszett or sharp S (ß). Unlike English, German spelling is highly phonetic: once you learn the sound of each letter combination, you can read almost any word aloud accurately.",
      "Key pronunciation tips: 'ei' sounds like 'eye' (mein), 'ie' sounds like 'ee' (wie), 'sch' sounds like 'sh' (Schule), 'v' usually sounds like 'f' (Vater), and 'w' sounds like English 'v' (Wasser).",
      "Greetings depend on both time of day and formality. Use 'Sie' with strangers, colleagues, and teachers ('Guten Tag, wie geht es Ihnen?'), and 'du' with friends and family ('Hallo, wie geht's?').",
    ],
    examples: [
      {
        german: "Guten Morgen! Ich heiße Lukas.",
        english: "Good morning! My name is Lukas.",
        note: "Used until around 11:00 a.m.",
      },
      {
        german: "Guten Tag, Frau Weber. Wie geht es Ihnen?",
        english: "Good day, Ms. Weber. How are you? (formal)",
        note: "Standard polite greeting.",
      },
      {
        german: "Tschüss, bis morgen!",
        english: "Bye, see you tomorrow! (informal)",
        note: "Use 'Auf Wiedersehen' in formal settings.",
      },
    ],
    vocabulary: [
      { german: "Guten Morgen", english: "Good morning" },
      { german: "Guten Tag", english: "Hello / Good day" },
      { german: "Guten Abend", english: "Good evening" },
      { german: "Auf Wiedersehen", english: "Goodbye (formal)" },
      { german: "Tschüss", english: "Bye (informal)" },
      { german: "Entschuldigung", article: "die", english: "Excuse me / Sorry" },
    ],
    grammarRules: [
      "All German nouns — not just names — are ALWAYS written with a capital initial letter (der Tag, die Stadt, das Buch).",
      "Use 'ß' (Eszett) after long vowels or diphthongs (heißen, Straße), and 'ss' after short vowels (Tasse, Wasser).",
      "Formal 'Sie' (you) and 'Ihnen' (to you) are always capitalized in the middle of a sentence.",
    ],
    commonMistakes: [
      {
        wrong: "Guten tag, wie geht es ihnen?",
        right: "Guten Tag, wie geht es Ihnen?",
        why: "Nouns like 'Tag' and the formal pronoun 'Ihnen' must be capitalized.",
      },
      {
        wrong: "Ich heisse Anna (in standard German)",
        right: "Ich heiße Anna.",
        why: "After the diphthong 'ei', Germany and Austria use 'ß' rather than 'ss' (except in Switzerland).",
      },
    ],
    practiceExercises: [
      {
        prompt: "How do you say 'Good evening' in German?",
        answer: "Guten Abend",
        hint: "Starts with Guten + evening (Abend).",
      },
      {
        prompt: "Which letter makes the 'ee' sound in 'wie'?",
        answer: "ie",
        hint: "Remember: 'ie' sounds like 'ee', while 'ei' sounds like 'eye'.",
      },
    ],
    relatedQuizIds: ["quiz-01", "quiz-03"],
  },
  {
    id: "lesson-a1-02",
    number: 2,
    level: "A1",
    topic: "Introducing Yourself, Countries & Family",
    title: "Introducing Yourself, Nationalities & Family",
    estimatedMinutes: 12,
    intro:
      "Learn how to state your name, origin, languages, and introduce your family members naturally.",
    explanation: [
      "To introduce yourself, you can use 'Ich bin...' (I am), 'Ich heiße...' (My name is), or 'Mein Name ist...'. To say where you come from, use 'Ich komme aus...' + country.",
      "Countries in German usually take no article ('aus Deutschland', 'aus Spanien', 'aus Japan'), EXCEPT a few plural or feminine/masculine countries such as 'aus der Schweiz', 'aus der Türkei', or 'aus den USA'.",
      "Family vocabulary helps you talk about people close to you using possessive articles: 'mein Vater' (masc./neut.) and 'meine Mutter / meine Eltern' (fem./plural).",
    ],
    examples: [
      {
        german: "Ich komme aus Österreich und wohne in Wien.",
        english: "I come from Austria and live in Vienna.",
      },
      {
        german: "Ich spreche Deutsch, Englisch und ein bisschen Spanisch.",
        english: "I speak German, English, and a little Spanish.",
      },
      {
        german: "Meine Schwester heißt Lena und mein Bruder heißt Tim.",
        english: "My sister is called Lena and my brother is called Tim.",
      },
    ],
    vocabulary: [
      { german: "Land", article: "das", plural: "Länder", english: "country" },
      { german: "Sprache", article: "die", plural: "Sprachen", english: "language" },
      { german: "Mutter", article: "die", plural: "Mütter", english: "mother" },
      { german: "Vater", article: "der", plural: "Väter", english: "father" },
      { german: "Geschwister", article: "die (pl.)", english: "siblings" },
      { german: "Freund", article: "der", plural: "Freunde", english: "friend (male)" },
    ],
    grammarRules: [
      "Use 'aus' for country of origin ('Ich komme aus Frankreich'), and 'in' for where you live ('Ich wohne in Berlin').",
      "Female nationalities/professions typically add '-in' (der Deutsche / die Deutsche, der Student / die Studentin).",
      "With feminine and plural family nouns, 'mein' adds '-e' -> 'meine Mutter', 'meine Eltern'.",
    ],
    commonMistakes: [
      {
        wrong: "Ich komme von Deutschland.",
        right: "Ich komme aus Deutschland.",
        why: "Country/city of origin always uses 'aus', not 'von'.",
      },
      {
        wrong: "Ich bin eine Student.",
        right: "Ich bin Student. / Ich bin Studentin.",
        why: "Professions and nationalities after 'sein' normally omit 'ein/eine' in German.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Complete: 'Ich ___ aus der Schweiz.' (kommen)",
        answer: "komme",
        hint: "1st person singular ends in -e.",
      },
      {
        prompt: "Translate: 'My father lives in Munich.'",
        answer: "Mein Vater wohnt in München.",
        hint: "Use 'Mein' for masculine 'Vater'.",
      },
    ],
    relatedQuizIds: ["quiz-02", "quiz-11"],
  },
  {
    id: "lesson-a1-03",
    number: 3,
    level: "A1",
    topic: "Numbers, Days, Months & Time",
    title: "Numbers, Calendar & Telling Time",
    estimatedMinutes: 12,
    intro:
      "Count from zero to one hundred, talk about days of the week, months, and tell the time in everyday German.",
    explanation: [
      "Numbers 1–12 are unique (eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf). From 13–19, combine the digit + zehn (dreizehn, vierzehn). Notice 16 (sechzehn) and 17 (siebzehn) drop a letter.",
      "From 21–99, German reverses the English order: say the ones digit FIRST, then 'und', then the tens digit — all as one word! For example, 24 = vierundzwanzig (four-and-twenty).",
      "All days of the week (der Montag, der Dienstag, der Mittwoch, der Donnerstag, der Freitag, der Samstag, der Sonntag) and months (der Januar ... der Dezember) are masculine ('der'). Use 'am' before days ('am Montag') and 'im' before months ('im Mai').",
    ],
    examples: [
      {
        german: "Der Deutschkurs findet am Mittwoch um neun Uhr statt.",
        english: "The German class takes place on Wednesday at nine o'clock.",
      },
      {
        german: "Mein Geburtstag ist im Oktober.",
        english: "My birthday is in October.",
      },
      {
        german: "Es ist Viertel nach drei. (15:15)",
        english: "It is a quarter past three.",
      },
    ],
    vocabulary: [
      { german: "Woche", article: "die", plural: "Wochen", english: "week" },
      { german: "Monat", article: "der", plural: "Monate", english: "month" },
      { german: "Uhr", article: "die", plural: "Uhren", english: "clock / o'clock" },
      { german: "heute", english: "today" },
      { german: "morgen", english: "tomorrow" },
      { german: "gestern", english: "yesterday" },
    ],
    grammarRules: [
      "Prepositions with time: 'um' + clock time (um 8 Uhr), 'am' + day/part of day (am Montag, am Abend), 'im' + month/season (im Sommer).",
      "Careful with 'halb': 'halb vier' means 3:30 (halfway TO four), NOT 4:30!",
      "21–99 are written as one long compound word without spaces (fünfunddreißig = 35).",
    ],
    commonMistakes: [
      {
        wrong: "Es ist halb vier = 4:30.",
        right: "Es ist halb vier = 3:30.",
        why: "'halb' looks forward to the next full hour ('halfway to 4').",
      },
      {
        wrong: "In Montag habe ich Zeit.",
        right: "Am Montag habe ich Zeit.",
        why: "Days of the week always use 'am' (= an dem), never 'in'.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Write 42 in German:",
        answer: "zweiundvierzig",
        hint: "Ones digit (zwei) + und + tens digit (vierzig).",
      },
      {
        prompt: "Which preposition goes before 'Freitag'?",
        answer: "am",
        hint: "Days of the week use an + dem = ...",
      },
    ],
    relatedQuizIds: ["quiz-04", "quiz-05"],
  },
  {
    id: "lesson-a1-04",
    number: 4,
    level: "A1",
    topic: "Articles, Pronouns & Nominative vs. Accusative",
    title: "der, die, das, Pronouns & Nominative vs. Accusative",
    estimatedMinutes: 15,
    intro:
      "Learn German grammatical gender and how the direct object (Accusative) changes masculine articles.",
    explanation: [
      "Every German noun belongs to one of three grammatical genders: masculine (der), feminine (die), or neuter (das). Always learn each noun together with its article!",
      "Useful patterns: nouns ending in -ung, -heit, -keit, -tion, -tät are always feminine (die Zeitung, die Gesundheit). Nouns ending in -chen or -lein are always neuter (das Mädchen, das Brötchen). Days, months, and alcoholic drinks (except beer) are masculine.",
      "The Nominative case marks the subject (who is doing the action). The Accusative case marks the direct object (who/what receives the action). Only masculine changes: der -> den, ein -> einen, kein -> keinen.",
    ],
    examples: [
      {
        german: "Der Lehrer fragt den Schüler.",
        english: "The teacher asks the student.",
        note: "Der Lehrer (Nom.) -> den Schüler (Akk.).",
      },
      {
        german: "Wir kaufen einen Tisch und eine Lampe.",
        english: "We are buying a table and a lamp.",
        note: "der Tisch -> einen Tisch; die Lampe -> eine Lampe.",
      },
    ],
    vocabulary: [
      { german: "Tisch", article: "der", plural: "Tische", english: "table" },
      { german: "Lampe", article: "die", plural: "Lampen", english: "lamp" },
      { german: "Fenster", article: "das", plural: "Fenster", english: "window" },
      { german: "Zeitung", article: "die", plural: "Zeitungen", english: "newspaper" },
      { german: "Mädchen", article: "das", plural: "Mädchen", english: "girl" },
      { german: "Schüler", article: "der", plural: "Schüler", english: "student (school)" },
    ],
    grammarRules: [
      "Always use Nominative after 'sein' (to be) and 'werden' (to become): 'Das ist ein guter Kaffee' (NOT einen).",
      "Verbs like 'haben', 'brauchen', 'sehen', 'kaufen', 'lesen', 'trinken', and 'essen' take an Accusative direct object.",
      "Personal pronouns in Nominative: ich, du, er, sie, es, wir, ihr, sie, Sie.",
    ],
    commonMistakes: [
      {
        wrong: "Das ist einen Tisch.",
        right: "Das ist ein Tisch.",
        why: "'sein' never takes Accusative — both sides of 'ist' stay in Nominative.",
      },
      {
        wrong: "Ich brauche der Schlüssel.",
        right: "Ich brauche den Schlüssel.",
        why: "'Schlüssel' is masculine and is the direct object of 'brauchen', so it needs 'den'.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Complete: 'Ich trinke ___ Saft.' (der Saft, indefinite article)",
        answer: "einen",
        hint: "Accusative masculine indefinite article.",
      },
      {
        prompt: "What is the gender of 'die Wohnung'?",
        answer: "feminine",
        hint: "Nouns ending in -ung are always feminine.",
      },
    ],
    relatedQuizIds: ["quiz-06", "quiz-07", "quiz-13", "quiz-14"],
  },
  {
    id: "lesson-a1-05",
    number: 5,
    level: "A1",
    topic: "sein, haben, Present Tense, Questions & Negation",
    title: "Core Verbs, Questions & Negation (nicht vs. kein)",
    estimatedMinutes: 14,
    intro:
      "Build complete statements, W-questions, yes/no questions, and negative sentences using present-tense verbs.",
    explanation: [
      "The conjugated verb stands in Position 2 in statements ('Ich lerne Deutsch') and W-questions ('Wo wohnst du?'), and moves to Position 1 in yes/no questions ('Wohnst du in Berlin?').",
      "The verbs 'sein' (ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind) and 'haben' (ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben) are essential building blocks.",
      "Negate with 'kein-' before nouns that would take 'ein/eine' or no article ('Ich habe kein Geld'). Negate verbs, adjectives, or specific items with 'nicht' ('Ich arbeite heute nicht').",
    ],
    examples: [
      {
        german: "Woher kommst du und was machst du beruflich?",
        english: "Where do you come from and what do you do for a living?",
      },
      {
        german: "Hast du heute Zeit? — Nein, leider habe ich keine Zeit.",
        english: "Do you have time today? — No, unfortunately I have no time.",
      },
      {
        german: "Das Wetter ist heute nicht warm.",
        english: "The weather is not warm today.",
      },
    ],
    vocabulary: [
      { german: "warum", english: "why" },
      { german: "wann", english: "when" },
      { german: "woher", english: "where from" },
      { german: "wohin", english: "where to" },
      { german: "nicht", english: "not" },
      { german: "kein", english: "no / not a" },
    ],
    grammarRules: [
      "If a sentence starts with a time or place expression, invert subject and verb: 'Heute bin ich zu Hause.'",
      "Use 'doch' instead of 'ja' to say 'yes' in contradiction to a negative question ('Hast du kein Auto?' — 'Doch, ich habe eins!').",
      "Stem-changing verbs like 'lesen' (du liest), 'sehen' (du siehst), and 'schlafen' (du schläfst) only change in 'du' and 'er/sie/es'.",
    ],
    commonMistakes: [
      {
        wrong: "Ich habe nicht Geschwister.",
        right: "Ich habe keine Geschwister.",
        why: "Plural nouns without a definite article negate with 'keine'.",
      },
      {
        wrong: "Du bist hast Hunger.",
        right: "Du hast Hunger.",
        why: "In German you 'have' hunger ('Hunger haben'), not 'are' hungry with haben.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Negate: 'Ich trinke Kaffee.'",
        answer: "Ich trinke keinen Kaffee.",
        hint: "Kaffee is masculine (der Kaffee) and uncountable/indefinite here.",
      },
      {
        prompt: "Conjugate 'sein' for 'ihr':",
        answer: "seid",
        hint: "ihr seid (ends in -d).",
      },
    ],
    relatedQuizIds: ["quiz-08", "quiz-09", "quiz-15"],
  },
  {
    id: "lesson-a1-06",
    number: 6,
    level: "A1",
    topic: "Food, Drinks, Shopping & Everyday Expressions",
    title: "Ordering Food, Shopping & Everyday Conversations",
    estimatedMinutes: 12,
    intro:
      "Use polite phrases like 'Ich hätte gern...' and 'Wie viel kostet...?' in cafés, bakeries, and supermarkets.",
    explanation: [
      "When ordering food or buying items politely in Germany, 'Ich möchte...' (I would like) and 'Ich hätte gern...' (I would gladly have) are much more polite than 'Ich will...' (I want).",
      "In shops and markets, ask prices with 'Wie viel kostet das?' (singular) or 'Wie viel kosten die Äpfel?' (plural). Common units include Gramm (g), Kilogramm (kg), Liter (l), and Stück (piece).",
      "Essential everyday expressions like 'Guten Appetit!', 'Prost!', 'Kein Problem', and 'Stimmt so' (keep the change) make real-life interactions smooth and natural.",
    ],
    examples: [
      {
        german: "Ich hätte gern ein Brötchen mit Käse und einen Kaffee, bitte.",
        english: "I would like a bread roll with cheese and a coffee, please.",
      },
      {
        german: "Entschuldigung, was kostet dieses Buch?",
        english: "Excuse me, how much does this book cost?",
      },
      {
        german: "Zahlen, bitte! — Das macht zusammen 14,50 Euro.",
        english: "Check, please! — That comes to 14.50 euros altogether.",
      },
    ],
    vocabulary: [
      { german: "Brötchen", article: "das", plural: "Brötchen", english: "bread roll" },
      { german: "Rechnung", article: "die", plural: "Rechnungen", english: "bill / check" },
      { german: "kosten", english: "to cost" },
      { german: "schmecken", english: "to taste (good)" },
      { german: "zusammen", english: "together" },
      { german: "bar", english: "in cash" },
    ],
    grammarRules: [
      "Notice 'schmecken' works like 'gefallen': 'Die Suppe schmeckt mir gut' (The soup tastes good to me).",
      "Plural measurements in German stay singular after numbers for masculine/neuter units: 'zwei Kilo Tomaten', 'drei Glas Wasser' (but 'zwei Tassen Kaffee').",
    ],
    commonMistakes: [
      {
        wrong: "Wie viel kostet die Tomaten?",
        right: "Wie viel kosten die Tomaten?",
        why: "'die Tomaten' is plural, so the verb must be plural ('kosten').",
      },
    ],
    practiceExercises: [
      {
        prompt: "Ask politely for the bill in a restaurant:",
        answer: "Die Rechnung, bitte!",
        hint: "Also 'Zahlen, bitte!' works.",
      },
    ],
    relatedQuizIds: ["quiz-10", "quiz-12"],
  },
];

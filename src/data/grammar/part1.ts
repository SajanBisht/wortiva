import { GrammarTopic } from "@/types";

export const GRAMMAR_A1_A2: GrammarTopic[] = [
  {
    id: "gram-articles-cases",
    title: "German Articles & The Four Cases",
    level: "A1",
    difficulty: "Easy",
    summary:
      "Master definite and indefinite articles (der, die, das, ein, eine) across Nominative, Accusative, Dative, and Genitive.",
    explanation: [
      "Every German noun has a grammatical gender: masculine (der), feminine (die), or neuter (das). Plural nouns always take 'die' in the nominative and accusative.",
      "Articles change depending on the noun's role in the sentence (case): Nominative is the subject, Accusative is the direct object, Dative is the indirect object, and Genitive shows possession.",
      "In A1, notice that only masculine articles change from Nominative to Accusative (der -> den, ein -> einen). Feminine, neuter, and plural stay the same!",
    ],
    tables: [
      {
        title: "Definite Articles (the) Across All Four Cases",
        headers: ["Case", "Masculine", "Feminine", "Neuter", "Plural"],
        rows: [
          ["Nominative (subject)", "der", "die", "das", "die"],
          ["Accusative (direct obj.)", "den", "die", "das", "die"],
          ["Dative (indirect obj.)", "dem", "der", "dem", "den (+ -n)"],
          ["Genitive (possession)", "des (+ -s/-es)", "der", "des (+ -s/-es)", "der"],
        ],
      },
      {
        title: "Indefinite Articles (a / an) & Negation (kein)",
        headers: ["Case", "Masculine", "Feminine", "Neuter", "Plural (kein)"],
        rows: [
          ["Nominative", "ein / kein", "eine / keine", "ein / kein", "keine"],
          ["Accusative", "einen / keinen", "eine / keine", "ein / kein", "keine"],
          ["Dative", "einem / keinem", "einer / keiner", "einem / keinem", "keinen (+ -n)"],
        ],
      },
    ],
    examples: [
      {
        german: "Der Mann trinkt einen Kaffee.",
        english: "The man drinks a coffee.",
        highlight: "Der (Nom.) / einen (Akk.)",
      },
      {
        german: "Ich gebe dem Kind ein Buch.",
        english: "I give the child a book.",
        highlight: "dem Kind (Dat.)",
      },
      {
        german: "Die Tasche der Frau ist blau.",
        english: "The woman's bag is blue.",
        highlight: "der Frau (Gen.)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Ich habe der Tisch gekauft.",
        right: "Ich habe den Tisch gekauft.",
        explanation:
          "'Tisch' is masculine and acts as the direct object of 'kaufen', so it must take the accusative 'den'.",
      },
      {
        wrong: "Sie hilft die Kinder.",
        right: "Sie hilft den Kindern.",
        explanation:
          "The verb 'helfen' always takes the Dative case, and plural dative nouns add '-n' (den Kindern).",
      },
    ],
    practiceExercises: [
      {
        question: "Ich sehe ___ Hund im Park. (der Hund)",
        options: ["der", "den", "dem", "des"],
        answer: "den",
        explanation: "'sehen' takes the Accusative case. Masculine 'der' becomes 'den'.",
      },
      {
        question: "Er schenkt ___ Schwester Blumen. (die Schwester)",
        options: ["die", "der", "den", "dem"],
        answer: "der",
        explanation: "'schenken' takes a Dative indirect object. Feminine 'die' becomes 'der' in Dative.",
      },
    ],
    relatedQuizIds: ["quiz-06", "quiz-13", "quiz-14", "quiz-16", "quiz-51"],
  },
  {
    id: "gram-personal-pronouns",
    title: "Personal & Possessive Pronouns",
    level: "A1",
    difficulty: "Easy",
    summary:
      "Learn how ich, du, er, sie, es, wir, ihr, sie, Sie decline across cases and how possessive articles (mein, dein, sein, ihr) agree with nouns.",
    explanation: [
      "German distinguishes between informal 'du' (singular), informal 'ihr' (plural), and formal 'Sie' (singular and plural, always capitalized).",
      "Personal pronouns change form in Accusative and Dative (e.g., ich -> mich -> mir). Knowing whether a verb uses Accusative or Dative is essential.",
      "Possessive articles (mein, dein, sein, ihr, unser, euer, ihr, Ihr) follow the exact same endings as 'ein / kein'.",
    ],
    tables: [
      {
        title: "Personal Pronoun Declension",
        headers: ["Nominative", "Accusative", "Dative", "English"],
        rows: [
          ["ich", "mich", "mir", "I / me"],
          ["du", "dich", "dir", "you (sg. inf.)"],
          ["er", "ihn", "ihm", "he / him"],
          ["sie", "sie", "ihr", "she / her"],
          ["es", "es", "ihm", "it"],
          ["wir", "uns", "uns", "we / us"],
          ["ihr", "euch", "euch", "you (pl. inf.)"],
          ["sie / Sie", "sie / Sie", "ihnen / Ihnen", "they / you (formal)"],
        ],
      },
    ],
    examples: [
      {
        german: "Kannst du mir bitte helfen?",
        english: "Can you help me, please?",
        highlight: "mir (Dative)",
      },
      {
        german: "Ich rufe dich heute Abend an.",
        english: "I will call you tonight.",
        highlight: "dich (Accusative)",
      },
      {
        german: "Wie geht es Ihnen, Herr Müller?",
        english: "How are you, Mr. Müller?",
        highlight: "Ihnen (Formal Dative)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Das Buch gehört zu mich.",
        right: "Das Buch gehört mir.",
        explanation: "'gehören' takes a direct Dative pronoun ('mir') without 'zu'.",
      },
      {
        wrong: "Wie geht es dich?",
        right: "Wie geht es dir?",
        explanation: "The fixed expression 'Wie geht es...' always uses the Dative case ('dir', 'Ihnen', 'euch').",
      },
    ],
    practiceExercises: [
      {
        question: "Mein Bruder ist krank. Ich besuche ___ heute.",
        options: ["er", "ihn", "ihm", "seinen"],
        answer: "ihn",
        explanation: "'besuchen' takes the Accusative case; 'er' in Accusative is 'ihn'.",
      },
      {
        question: "Gefällt ___ die neue Wohnung?",
        options: ["du", "dich", "dir", "dein"],
        answer: "dir",
        explanation: "'gefallen' requires the Dative case ('Wie gefällt es dir?').",
      },
    ],
    relatedQuizIds: ["quiz-07", "quiz-16"],
  },
  {
    id: "gram-present-conjugation",
    title: "Verb Conjugation: sein, haben & Present Tense",
    level: "A1",
    difficulty: "Easy",
    summary:
      "Conjugate regular, stem-changing, and essential irregular verbs (sein, haben, werden) in the German present tense.",
    explanation: [
      "Regular German verbs drop '-en' from the infinitive to form the stem and add personal endings: -e, -st, -t, -en, -t, -en.",
      "Some strong verbs change their stem vowel in the 2nd and 3rd person singular (du, er/sie/es), such as 'sprechen' (du sprichst) or 'fahren' (du fährst).",
      "The two most frequent verbs, 'sein' (to be) and 'haben' (to have), are irregular and also serve as auxiliary verbs for the past tense.",
    ],
    tables: [
      {
        title: "Present Tense Conjugation Comparison",
        headers: ["Pronoun", "lernen (regular)", "sprechen (stem-change)", "sein (to be)", "haben (to have)"],
        rows: [
          ["ich", "lerne", "spreche", "bin", "habe"],
          ["du", "lernst", "sprichst", "bist", "hast"],
          ["er / sie / es", "lernt", "spricht", "ist", "hat"],
          ["wir", "lernen", "sprechen", "sind", "haben"],
          ["ihr", "lernt", "sprecht", "seid", "habt"],
          ["sie / Sie", "lernen", "sprechen", "sind", "haben"],
        ],
      },
    ],
    examples: [
      {
        german: "Ich bin müde, aber ich habe viel Arbeit.",
        english: "I am tired, but I have a lot of work.",
        highlight: "bin / habe",
      },
      {
        german: "Sprichst du Deutsch und Englisch?",
        english: "Do you speak German and English?",
        highlight: "Sprichst (e -> i)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Er sprecht sehr schnell.",
        right: "Er spricht sehr schnell.",
        explanation: "'sprechen' has an e -> i stem vowel change in 'du' and 'er/sie/es'.",
      },
      {
        wrong: "Ihr seit sehr nett.",
        right: "Ihr seid sehr nett.",
        explanation: "The verb form for 'ihr' is 'seid' (with a 'd'), whereas 'seit' is the preposition 'since'.",
      },
    ],
    practiceExercises: [
      {
        question: "Ihr ___ heute leider keine Zeit.",
        options: ["haben", "hast", "habt", "habe"],
        answer: "habt",
        explanation: "With 'ihr' (you all), 'haben' conjugates to 'habt'.",
      },
      {
        question: "Anna ___ morgen nach Hamburg.",
        options: ["fahrt", "fährt", "fährst", "fahren"],
        answer: "fährt",
        explanation: "'fahren' takes an umlaut (a -> ä) in 3rd person singular: 'sie fährt'.",
      },
    ],
    relatedQuizIds: ["quiz-08", "quiz-09", "quiz-31"],
  },
  {
    id: "gram-word-order-negation",
    title: "Basic Sentence Structure & Negation",
    level: "A1",
    difficulty: "Easy",
    summary:
      "Understand the V2 (verb-second) rule, W-questions, yes/no questions, and when to use 'nicht' vs. 'kein'.",
    explanation: [
      "In standard German statements, the conjugated verb MUST occupy the second grammatical position (V2), even when time or place comes first (e.g., 'Heute lerne ich Deutsch.').",
      "In yes/no questions, the conjugated verb moves to position 1 ('Lernst du Deutsch?'). In W-questions, the question word (Wer, Was, Wo, Wann, Warum, Wie) comes first, followed by the verb in position 2.",
      "Use 'kein-' (with article endings) to negate nouns with an indefinite article or no article ('Ich habe keine Zeit'). Use 'nicht' to negate verbs, adjectives, adverbs, or nouns with definite articles/possessives ('Ich komme heute nicht').",
    ],
    tables: [
      {
        title: "Sentence Position Blueprint",
        headers: ["Sentence Type", "Position 1", "Position 2 (Verb)", "Middle / End"],
        rows: [
          ["Standard Statement", "Ich", "lerne", "heute Deutsch."],
          ["Inverted Statement", "Heute", "lerne", "ich Deutsch."],
          ["W-Question", "Wann", "lernst", "du Deutsch?"],
          ["Yes/No Question", "—", "Lernst", "du heute Deutsch?"],
        ],
      },
    ],
    examples: [
      {
        german: "Morgen fahren wir nach Köln.",
        english: "Tomorrow we are driving to Cologne.",
        highlight: "fahren (Pos. 2)",
      },
      {
        german: "Ich trinke keinen Kaffee, ich trinke Tee.",
        english: "I don't drink coffee; I drink tea.",
        highlight: "keinen (noun negation)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Heute ich lerne Deutsch.",
        right: "Heute lerne ich Deutsch.",
        explanation: "Because 'Heute' fills position 1, the verb 'lerne' must stay in position 2, pushing 'ich' after the verb.",
      },
      {
        wrong: "Ich habe nicht Auto.",
        right: "Ich habe kein Auto.",
        explanation: "Use 'kein' to negate an indefinite or bare noun ('ein Auto' -> 'kein Auto').",
      },
    ],
    practiceExercises: [
      {
        question: "Choose the correct word order:",
        options: [
          "Am Montag wir gehen ins Kino.",
          "Am Montag gehen wir ins Kino.",
          "Gehen am Montag wir ins Kino.",
        ],
        answer: "Am Montag gehen wir ins Kino.",
        explanation: "In German main clauses, the conjugated verb ('gehen') stays in the second position.",
      },
    ],
    relatedQuizIds: ["quiz-15", "quiz-24", "quiz-33"],
  },
  {
    id: "gram-modal-separable",
    title: "Modal Verbs & Separable Verbs",
    level: "A2",
    difficulty: "Medium",
    summary:
      "Form sentence brackets (Satzklammer) with modal verbs (können, müssen, wollen, dürfen, sollen, mögen) and separable prefixes.",
    explanation: [
      "German uses a 'sentence bracket' (Satzklammer): the conjugated modal verb sits in position 2, and the second verb goes to the very end in its infinitive form.",
      "Notice that in the singular (ich, du, er/sie/es), modal verbs often change their vowel and have NO '-e' or '-t' ending for 'ich' and 'er/sie/es' (e.g., ich kann, er muss).",
      "Separable verbs (like aufstehen, einkaufen, anrufen) split in main clauses: the conjugated stem is in position 2, and the prefix moves to the end of the clause.",
    ],
    tables: [
      {
        title: "Essential Modal Verbs (Present Tense)",
        headers: ["Pronoun", "können (can)", "müssen (must)", "wollen (want)", "dürfen (may)"],
        rows: [
          ["ich", "kann", "muss", "will", "darf"],
          ["du", "kannst", "musst", "willst", "darfst"],
          ["er / sie / es", "kann", "muss", "will", "darf"],
          ["wir", "können", "müssen", "wollen", "dürfen"],
          ["ihr", "könnt", "müsst", "wollt", "dürft"],
          ["sie / Sie", "können", "müssen", "wollen", "dürfen"],
        ],
      },
    ],
    examples: [
      {
        german: "Wir müssen morgen früh aufstehen.",
        english: "We have to get up early tomorrow.",
        highlight: "müssen ... aufstehen (Infinitive stays together after modal!)",
      },
      {
        german: "Ich rufe dich nach dem Essen an.",
        english: "I will call you after the meal.",
        highlight: "rufe ... an (Separated in main clause)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Er kannt gut schwimmen.",
        right: "Er kann gut schwimmen.",
        explanation: "Modal verbs never take '-t' in the 3rd person singular ('er kann', not 'kannt').",
      },
    ],
    practiceExercises: [
      {
        question: "Der Zug ___ um 18:10 Uhr ___.",
        options: ["fährt ... ab", "abfährt ... —", "abfahren ... tut", "fährt ... auf"],
        answer: "fährt ... ab",
        explanation: "'abfahren' splits in the present tense: 'fährt' in position 2 and 'ab' at the end.",
      },
    ],
    relatedQuizIds: ["quiz-17", "quiz-18"],
  },
  {
    id: "gram-tenses-perfekt-praeteritum",
    title: "Tense Comparison: Perfekt vs. Präteritum",
    level: "A2",
    difficulty: "Medium",
    summary:
      "Learn when to use Perfekt in spoken German and Präteritum in writing or with sein/haben/modal verbs.",
    explanation: [
      "The Perfekt (conversational past) is formed with a present-tense auxiliary ('haben' or 'sein') in position 2 and a past participle (Partizip II) at the end.",
      "Use 'sein' as the auxiliary for verbs of movement/change of location (gehen, fahren, fliegen), change of state (aufwachen, einschlafen), plus 'sein', 'werden', and 'bleiben'. Most other verbs use 'haben'.",
      "The Präteritum (simple past) is standard in written narratives and newspapers, and is ALWAYS preferred in speech for 'sein' (war), 'haben' (hatte), and modal verbs (konnte, musste, wollte).",
    ],
    tables: [
      {
        title: "Auxiliary & Participle Forms",
        headers: ["Infinitive", "Präteritum (ich/er)", "Perfekt (3rd sg.)", "Meaning"],
        rows: [
          ["sein", "war", "ist gewesen", "to be"],
          ["haben", "hatte", "hat gehabt", "to have"],
          ["gehen", "ging", "ist gegangen", "to go"],
          ["machen", "machte", "hat gemacht", "to do / make"],
          ["lernen", "lernte", "hat gelernt", "to learn"],
          ["kaufen", "kaufte", "hat gekauft", "to buy"],
          ["anrufen", "rief an", "hat angerufen", "to call"],
        ],
      },
    ],
    examples: [
      {
        german: "Gestern bin ich mit dem Bus nach Hause gefahren.",
        english: "Yesterday I rode home by bus.",
        highlight: "bin ... gefahren (movement -> sein)",
      },
      {
        german: "Letztes Jahr hatte ich leider keine Zeit.",
        english: "Last year I unfortunately had no time.",
        highlight: "hatte (Präteritum of haben)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Ich habe nach Berlin geflogen.",
        right: "Ich bin nach Berlin geflogen.",
        explanation: "'fliegen' expresses movement from A to B, so it uses 'sein' in the Perfekt.",
      },
    ],
    practiceExercises: [
      {
        question: "Am Wochenende ___ wir unsere Freunde besucht.",
        options: ["sind", "haben", "waren", "hatten"],
        answer: "haben",
        explanation: "'besuchen' takes a direct object (Accusative) and uses 'haben' in Perfekt.",
      },
    ],
    relatedQuizIds: ["quiz-19", "quiz-31"],
  },
  {
    id: "gram-prepositions",
    title: "German Prepositions (Accusative, Dative & Two-Way)",
    level: "A2",
    difficulty: "Medium",
    summary:
      "Know which prepositions require Accusative, Dative, or either case depending on movement vs. location.",
    explanation: [
      "Accusative-only prepositions: durch, für, gegen, ohne, um. Always follow them with Accusative.",
      "Dative-only prepositions: aus, bei, mit, nach, seit, von, zu (plus gegenüber). Always follow them with Dative.",
      "Two-way prepositions (Wechselpräpositionen: an, auf, hinter, in, neben, über, unter, vor, zwischen) take Accusative for direction/movement ('Wohin?') and Dative for static location ('Wo?').",
    ],
    tables: [
      {
        title: "Preposition Case Reference",
        headers: ["Case", "Prepositions", "Example"],
        rows: [
          ["Always Accusative", "durch, für, gegen, ohne, um", "Das Geschenk ist für meinen Vater."],
          ["Always Dative", "aus, bei, mit, nach, seit, von, zu", "Ich fahre mit dem Zug."],
          ["Two-Way (Wohin? -> Akk.)", "an, auf, hinter, in, neben, über, unter, vor, zwischen", "Ich lege das Buch auf den Tisch."],
          ["Two-Way (Wo? -> Dat.)", "an, auf, hinter, in, neben, über, unter, vor, zwischen", "Das Buch liegt auf dem Tisch."],
        ],
      },
    ],
    examples: [
      {
        german: "Wir hängen das Bild an die Wand. Jetzt hängt es an der Wand.",
        english: "We hang the picture on the wall. Now it hangs on the wall.",
        highlight: "an die Wand (Akk.) -> an der Wand (Dat.)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Ich wohne bei meine Eltern.",
        right: "Ich wohne bei meinen Eltern.",
        explanation: "'bei' always takes Dative; plural dative adds '-n' (meinen Eltern).",
      },
    ],
    practiceExercises: [
      {
        question: "Die Katze schläft unter ___ Sofa. (das Sofa)",
        options: ["das", "dem", "den", "der"],
        answer: "dem",
        explanation: "Sleeping is a static position (Wo?), so 'unter' takes Dative ('das' -> 'dem').",
      },
    ],
    relatedQuizIds: ["quiz-21", "quiz-29"],
  },
  {
    id: "gram-subordinate-adjective",
    title: "Subordinate Clauses & Adjective Endings",
    level: "A2",
    difficulty: "Medium",
    summary:
      "Send the conjugated verb to the end with weil/dass/wenn and decline adjectives before nouns accurately.",
    explanation: [
      "Subordinating conjunctions like 'weil' (because), 'dass' (that), and 'wenn' (when/if) push the conjugated verb to the very end of the subordinate clause.",
      "If a subordinate clause comes FIRST in a sentence, the entire clause counts as Position 1, so the main clause starts immediately with its conjugated verb ('Weil ich müde bin, gehe ich schlafen.').",
      "Adjectives standing directly BEFORE a noun take endings (-e, -en, -er, -es) depending on the preceding article (definite, indefinite, or none), gender, and case.",
    ],
    tables: [
      {
        title: "Adjective Endings After Definite Articles (der, die, das)",
        headers: ["Case", "Masculine", "Feminine", "Neuter", "Plural"],
        rows: [
          ["Nominative", "der gute Mann", "die gute Frau", "das gute Kind", "die guten Leute"],
          ["Accusative", "den guten Mann", "die gute Frau", "das gute Kind", "die guten Leute"],
          ["Dative", "dem guten Mann", "der guten Frau", "dem guten Kind", "den guten Leuten"],
        ],
      },
      {
        title: "Adjective Endings After Indefinite Articles (ein, eine, kein)",
        headers: ["Case", "Masculine", "Feminine", "Neuter", "Plural (keine)"],
        rows: [
          ["Nominative", "ein guter Mann", "eine gute Frau", "ein gutes Kind", "keine guten Leute"],
          ["Accusative", "einen guten Mann", "eine gute Frau", "ein gutes Kind", "keine guten Leute"],
          ["Dative", "einem guten Mann", "einer guten Frau", "einem guten Kind", "keinen guten Leuten"],
        ],
      },
    ],
    examples: [
      {
        german: "Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.",
        english: "I am learning German because I want to work in Berlin.",
        highlight: "arbeiten möchte (modal at very end)",
      },
      {
        german: "Sie trägt einen schönen blauen Mantel.",
        english: "She is wearing a nice blue coat.",
        highlight: "einen schönen blauen Mantel (Acc. Masc.)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Ich komme nicht, weil ich bin krank.",
        right: "Ich komme nicht, weil ich krank bin.",
        explanation: "With 'weil', the conjugated verb 'bin' must go to the end of the clause.",
      },
    ],
    practiceExercises: [
      {
        question: "Er trinkt gern ___ Tee. (heiß, Nom./Akk. Masc. without article)",
        options: ["heißen", "heißer", "heißes", "heiße"],
        answer: "heißen",
        explanation: "'trinken' takes Accusative; 'Tee' is masculine. Without an article, strong Accusative masculine takes '-en' (heißen Tee).",
      },
    ],
    relatedQuizIds: ["quiz-22", "quiz-24", "quiz-30"],
  },
];

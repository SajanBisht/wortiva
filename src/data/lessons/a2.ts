import { Lesson } from "@/types";

export const LESSONS_A2: Lesson[] = [
  {
    id: "lesson-a2-01",
    number: 7,
    level: "A2",
    topic: "Dative Case & Accusative vs. Dative",
    title: "Mastering the Dative Case & Indirect Objects",
    estimatedMinutes: 14,
    intro:
      "Learn when to use the Dative case (dem, der, dem, den + -n) for recipients, Dative verbs, and Dative prepositions.",
    explanation: [
      "While Accusative answers 'Wen oder was?' (whom or what — the direct object), Dative answers 'Wem?' (to whom / for whom — the indirect object).",
      "In the Dative case, masculine and neuter take 'dem / einem', feminine takes 'der / einer', and plural takes 'den / meinen' PLUS an '-n' added to the end of the plural noun (unless it already ends in -n or -s).",
      "Several high-frequency verbs ALWAYS take Dative even when English uses a direct object: helfen (help), danken (thank), gehören (belong to), gefallen (please/like), schmecken (taste), and passen (fit).",
    ],
    examples: [
      {
        german: "Ich gebe meinem Bruder das Buch.",
        english: "I give my brother the book.",
        note: "meinem Bruder (Dat.) + das Buch (Akk.)",
      },
      {
        german: "Können Sie mir bitte helfen?",
        english: "Can you please help me?",
        note: "'helfen' always takes Dative ('mir').",
      },
      {
        german: "Wir fahren mit den Kindern ans Meer.",
        english: "We are driving to the sea with the children.",
        note: "'mit' + Dative plural ('den Kindern').",
      },
    ],
    vocabulary: [
      { german: "helfen", english: "to help (+ Dat.)" },
      { german: "gehören", english: "to belong to (+ Dat.)" },
      { german: "gefallen", english: "to appeal to / like (+ Dat.)" },
      { german: "danken", english: "to thank (+ Dat.)" },
      { german: "Geschenk", article: "das", plural: "Geschenke", english: "gift" },
      { german: "Nachbar", article: "der", plural: "Nachbarn", english: "neighbor" },
    ],
    grammarRules: [
      "Word order with two noun objects: Dative usually comes BEFORE Accusative ('Ich schenke der Freundin eine Uhr'). If the Accusative is a pronoun ('es', 'sie', 'ihn'), the pronoun comes FIRST ('Ich schenke sie ihr').",
      "Dative prepositions: aus, bei, mit, nach, seit, von, zu (and gegenüber).",
    ],
    commonMistakes: [
      {
        wrong: "Ich danke dich für deine Hilfe.",
        right: "Ich danke dir für deine Hilfe.",
        why: "'danken' requires the Dative pronoun 'dir', not Accusative 'dich'.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Fill in: 'Die Jacke passt ___ Mann gut.' (der Mann)",
        answer: "dem",
        hint: "'passen' takes Dative; masculine 'der' becomes 'dem'.",
      },
    ],
    relatedQuizIds: ["quiz-16", "quiz-21"],
  },
  {
    id: "lesson-a2-02",
    number: 8,
    level: "A2",
    topic: "Modal Verbs & Separable Verbs",
    title: "Modal Verbs, Obligation & Separable Prefixes",
    estimatedMinutes: 14,
    intro:
      "Express ability, permission, obligation, and daily routines using modal and separable verbs with proper sentence brackets.",
    explanation: [
      "German has six modal verbs: können (can), müssen (must/have to), dürfen (may/be allowed to), sollen (should/be supposed to), wollen (want), and mögen/möchten (like / would like).",
      "Remember the crucial distinction: 'nicht müssen' means 'don't have to' (no obligation), whereas 'nicht dürfen' means 'must not' (prohibition)!",
      "Separable prefixes (ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-) detach from the verb in simple present and Präteritum main clauses and land at the very end ('Ich kaufe am Samstag ein'). With a modal verb, they stay attached in the infinitive at the end ('Ich muss einkaufen').",
    ],
    examples: [
      {
        german: "Du darfst hier nicht rauchen, aber du musst nicht draußen warten.",
        english: "You must not smoke here, but you don't have to wait outside.",
      },
      {
        german: "Wann stehst du morgens auf?",
        english: "When do you get up in the morning?",
      },
    ],
    vocabulary: [
      { german: "aufstehen", english: "to get up" },
      { german: "einkaufen", english: "to go shopping" },
      { german: "anrufen", english: "to call (on the phone)" },
      { german: "mitbringen", english: "to bring along" },
      { german: "abfahren", english: "to depart" },
      { german: "einladen", english: "to invite" },
    ],
    grammarRules: [
      "Inseparable prefixes (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) NEVER separate (e.g., 'Ich verstehe dich', NOT 'stehe ver').",
      "Modal verb + separable verb: 'Kannst du mich bitte anrufen?' (no separation inside the infinitive).",
    ],
    commonMistakes: [
      {
        wrong: "Du musst hier nicht parken! (meaning: No parking)",
        right: "Du darfst hier nicht parken!",
        why: "Prohibition ('must not') is always 'nicht dürfen', while 'nicht müssen' means 'don't need to'.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Separate 'anrufen': 'Ich ___ meine Mutter jeden Sonntag ___.'",
        answer: "rufe ... an",
        hint: "Conjugated stem in Position 2, prefix 'an' at the end.",
      },
    ],
    relatedQuizIds: ["quiz-17", "quiz-18"],
  },
  {
    id: "lesson-a2-03",
    number: 9,
    level: "A2",
    topic: "Perfect Tense & Präteritum",
    title: "Talking About the Past: Perfekt & Präteritum",
    estimatedMinutes: 15,
    intro:
      "Form past participles accurately, choose between haben and sein, and use Präteritum of sein, haben, and modals.",
    explanation: [
      "To talk about past events in conversation, Germans rely on the Perfekt: conjugated 'haben' or 'sein' in Position 2 + Partizip II at the end.",
      "Regular verbs form Partizip II with ge- + stem + -t (gemacht, gelernt). Irregular/strong verbs often change their stem vowel and end in -en (gesprochen, geschrieben, getrunken). Verbs ending in -ieren (studieren -> studiert) or starting with inseparable prefixes (besuchen -> besucht) NEVER add 'ge-'!",
      "Separable verbs place '-ge-' right between the prefix and the stem: aufstehen -> aufgestanden, einkaufen -> eingekauft.",
    ],
    examples: [
      {
        german: "Wir haben gestern eine Pizza bestellt und viel gelacht.",
        english: "Yesterday we ordered a pizza and laughed a lot.",
        note: "'bestellen' -> bestellt (no ge-); 'lachen' -> gelacht.",
      },
      {
        german: "Sie ist um sieben Uhr nach Frankfurt geflogen.",
        english: "She flew to Frankfurt at seven o'clock.",
        note: "Movement from A to B uses 'sein'.",
      },
      {
        german: "Gestern war ich krank und konnte nicht arbeiten.",
        english: "Yesterday I was sick and couldn't work.",
        note: "sein & modals prefer Präteritum even in speech.",
      },
    ],
    vocabulary: [
      { german: "bleiben (ist geblieben)", english: "to stay" },
      { german: "fahren (ist gefahren)", english: "to drive / go" },
      { german: "verstehen (hat verstanden)", english: "to understand" },
      { german: "telefonieren (hat telefoniert)", english: "to phone" },
      { german: "fernsehen (hat ferngesehen)", english: "to watch TV" },
    ],
    grammarRules: [
      "Use 'sein' for intransitive verbs of movement (gehen, laufen, reisen, fliegen) and change of state (aufwachen, einschlafen, sterben, werden), plus 'sein' and 'bleiben'.",
      "Never add 'ge-' to -ieren verbs (fotografiert, organisiert, repariert).",
    ],
    commonMistakes: [
      {
        wrong: "Ich habe das Buch gestudiert.",
        right: "Ich habe Informatik studiert.",
        why: "Verbs ending in '-ieren' never take 'ge-' in Partizip II.",
      },
    ],
    practiceExercises: [
      {
        prompt: "What is the Partizip II of 'einkaufen'?",
        answer: "eingekauft",
        hint: "Insert -ge- between prefix 'ein' and stem 'kauft'.",
      },
    ],
    relatedQuizIds: ["quiz-19", "quiz-31"],
  },
  {
    id: "lesson-a2-04",
    number: 10,
    level: "A2",
    topic: "Reflexive Verbs, Comparatives & Possessives",
    title: "Reflexive Verbs, Comparisons & Possessive Articles",
    estimatedMinutes: 14,
    intro:
      "Describe daily habits with reflexive verbs, compare things with -er / am -sten, and use possessive articles accurately.",
    explanation: [
      "Reflexive verbs use a reflexive pronoun (mich, dich, sich, uns, euch, sich) that refers back to the subject — for example 'sich freuen' (to be happy), 'sich beeilen' (to hurry), or 'sich interessieren für'.",
      "When a reflexive sentence ALSO has another direct Accusative object (like a body part), the reflexive pronoun for ich/du becomes Dative (mir/dir): 'Ich putze mir die Zähne' (I brush my teeth).",
      "To compare adjectives: add '-er' + 'als' for the comparative ('schneller als'), and 'am ...-sten' for the superlative ('am schnellsten'). Short-vowel adjectives often add an umlaut (groß -> größer -> am größten; alt -> älter).",
    ],
    examples: [
      {
        german: "Ich dusche mich morgens, und danach kämme ich mir die Haare.",
        english: "I shower in the morning, and afterward I comb my hair.",
      },
      {
        german: "Der Zug ist schneller als der Bus, aber das Flugzeug ist am schnellsten.",
        english: "The train is faster than the bus, but the airplane is fastest.",
      },
      {
        german: "Heute ist es genauso warm wie gestern.",
        english: "Today it is just as warm as yesterday.",
      },
    ],
    vocabulary: [
      { german: "sich beeilen", english: "to hurry" },
      { german: "sich ausruhen", english: "to rest" },
      { german: "sich ärgern (über)", english: "to get annoyed (about)" },
      { german: "besser / am besten", english: "better / best (irregular)" },
      { german: "lieber / am liebsten", english: "rather / most preferably" },
    ],
    grammarRules: [
      "Equal comparisons use 'so ... wie' ('so groß wie'). Unequal comparisons use comparative + 'als' ('größer als').",
      "Irregular comparisons: gut -> besser -> am besten; viel -> mehr -> am meisten; gern -> lieber -> am liebsten.",
    ],
    commonMistakes: [
      {
        wrong: "Berlin ist größer wie Hamburg.",
        right: "Berlin ist größer als Hamburg.",
        why: "Always use 'als' (than) with comparatives, and 'wie' (as) only for equal comparisons.",
      },
    ],
    practiceExercises: [
      {
        prompt: "What is the superlative of 'gern'?",
        answer: "am liebsten",
        hint: "gern -> lieber -> ...",
      },
    ],
    relatedQuizIds: ["quiz-20", "quiz-23"],
  },
  {
    id: "lesson-a2-05",
    number: 11,
    level: "A2",
    topic: "Two-Way Prepositions & Adjective Endings",
    title: "Two-Way Prepositions & Adjective Declension Basics",
    estimatedMinutes: 15,
    intro:
      "Distinguish movement (Wohin? -> Accusative) from static position (Wo? -> Dative) and apply clean adjective endings.",
    explanation: [
      "The nine two-way prepositions (an, auf, hinter, in, neben, über, unter, vor, zwischen) take Accusative when indicating direction toward a destination ('Wohin?') and Dative when indicating a static location ('Wo?').",
      "Verb pairs reflect this contrast: stellen/stehen, legen/liegen, setzen/sitzen, hängen/hängen. Action verbs (stellen, legen, setzen) go with Accusative; state verbs (stehen, liegen, sitzen) go with Dative.",
      "Before nouns, adjectives take endings (-e or -en after der/die/das; -er/-e/-es/-en after ein/eine). After 'der/die/das', only Nominative singular (all 3 genders) and Accusative feminine/neuter take '-e'; almost everything else takes '-en'!",
    ],
    examples: [
      {
        german: "Ich stelle die Vase auf den Tisch. Jetzt steht sie auf dem Tisch.",
        english: "I put the vase onto the table. Now it is standing on the table.",
      },
      {
        german: "Das ist ein interessanter Film mit einem bekannten Schauspieler.",
        english: "That is an interesting film with a well-known actor.",
      },
    ],
    vocabulary: [
      { german: "legen / liegen", english: "to lay (Akk.) / to lie (Dat.)" },
      { german: "stellen / stehen", english: "to place upright (Akk.) / to stand (Dat.)" },
      { german: "setzen / sitzen", english: "to seat (Akk.) / to sit (Dat.)" },
      { german: "Wand", article: "die", plural: "Wände", english: "wall" },
      { german: "Regal", article: "das", plural: "Regale", english: "shelf" },
    ],
    grammarRules: [
      "After ANY plural definite/possessive article (die, meine, keine), adjectives ALWAYS end in '-en' ('die netten Kollegen').",
      "In Dative singular with any article (dem, der, einem, einer), adjectives ALWAYS end in '-en' ('in der großen Stadt').",
    ],
    commonMistakes: [
      {
        wrong: "Das Handy liegt auf den Schreibtisch.",
        right: "Das Handy liegt auf dem Schreibtisch.",
        why: "'liegen' describes a static location ('Wo?'), so 'auf' must take Dative ('dem Schreibtisch').",
      },
    ],
    practiceExercises: [
      {
        prompt: "Complete: 'Wir gehen heute in ___ Kino.' (das Kino, Wohin?)",
        answer: "das (or ins)",
        hint: "Direction 'Wohin?' uses Accusative ('in das' = 'ins').",
      },
    ],
    relatedQuizIds: ["quiz-21", "quiz-22"],
  },
  {
    id: "lesson-a2-06",
    number: 12,
    level: "A2",
    topic: "Subordinate Clauses, Health, Travel & Appointments",
    title: "weil, dass, wenn & Practical Everyday Situations",
    estimatedMinutes: 14,
    intro:
      "Connect ideas with subordinate clauses (verb-final word order) and handle doctor visits, travel bookings, and housing.",
    explanation: [
      "Subordinating conjunctions ('weil' = because, 'dass' = that, 'wenn' = when/whenever/if) introduce dependent clauses and send the conjugated verb to the END of that clause, separated by a comma.",
      "With a modal verb or Perfekt in a subordinate clause, the conjugated auxiliary/modal comes LAST: '..., weil ich heute arbeiten muss' / '..., weil er einen Termin vereinbart hat.'",
      "For everyday A2 situations — making appointments ('Ich möchte einen Termin vereinbaren'), visiting a doctor ('Ich habe Kopfschmerzen'), or asking about apartments ('Wie hoch ist die Warmmiete?') — subordinate clauses let you explain reasons politely.",
    ],
    examples: [
      {
        german: "Ich gehe zum Arzt, weil ich seit gestern Fieber habe.",
        english: "I am going to the doctor because I have had a fever since yesterday.",
      },
      {
        german: "Ich hoffe, dass der Zug pünktlich ankommt.",
        english: "I hope that the train arrives on time.",
      },
      {
        german: "Wenn du möchtest, können wir morgen eine Wohnung besichtigen.",
        english: "If you like, we can view an apartment tomorrow.",
      },
    ],
    vocabulary: [
      { german: "Termin", article: "der", plural: "Termine", english: "appointment" },
      { german: "Gesundheit", article: "die", english: "health" },
      { german: "Rezept", article: "das", plural: "Rezepte", english: "prescription / recipe" },
      { german: "Miete", article: "die", plural: "Mieten", english: "rent" },
      { german: "Verspätung", article: "die", plural: "Verspätungen", english: "delay" },
    ],
    grammarRules: [
      "Always place a comma before 'weil', 'dass', and 'wenn'.",
      "If the 'wenn/weil' clause starts the sentence, apply the 'Verb-Comma-Verb' rule: 'Wenn es regnet, bleiben wir zu Hause.'",
    ],
    commonMistakes: [
      {
        wrong: "Ich bleibe zu Hause, weil ich habe Kopfschmerzen.",
        right: "Ich bleibe zu Hause, weil ich Kopfschmerzen habe.",
        why: "'weil' sends the conjugated verb 'habe' to the end of the clause.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Combine with 'dass': 'Er sagt, ___ er heute später kommt.'",
        answer: "dass",
        hint: "Subordinating conjunction meaning 'that'.",
      },
    ],
    relatedQuizIds: ["quiz-24", "quiz-25"],
  },
];

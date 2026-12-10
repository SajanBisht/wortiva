import { Lesson } from "@/types";

export const LESSONS_B1: Lesson[] = [
  {
    id: "lesson-b1-01",
    number: 13,
    level: "B1",
    topic: "Relative Clauses & Genitive Case",
    title: "Relative Clauses, Genitive Possession & Prepositions",
    estimatedMinutes: 15,
    intro:
      "Describe people and things precisely with relative clauses and use the Genitive case with nouns and prepositions like wegen and trotz.",
    explanation: [
      "Relative clauses function like multi-word adjectives describing a noun. Select the relative pronoun's gender and number from the noun it describes, and its case from its grammatical function inside the relative clause.",
      "Example: 'Die Kollegin, mit der ich spreche, ist neu.' ('Kollegin' = feminine singular; 'mit' requires Dative -> 'der'). In Dative plural, use 'denen' ('Die Freunde, denen ich helfe...').",
      "The Genitive case uses 'des' (+ -s/-es on masc./neut. nouns) and 'der' (fem./plural). It follows prepositions such as während (during), wegen (because of), trotz (despite), and statt (instead of).",
    ],
    examples: [
      {
        german: "Der Film, den wir gestern gesehen haben, war sehr spannend.",
        english: "The movie that we saw yesterday was very exciting.",
      },
      {
        german: "Trotz des starken Regens sind wir spazieren gegangen.",
        english: "Despite the heavy rain, we went for a walk.",
      },
    ],
    vocabulary: [
      { german: "während", english: "during (+ Gen.) / while" },
      { german: "trotz", english: "despite (+ Gen.)" },
      { german: "wegen", english: "because of (+ Gen.)" },
      { german: "statt", english: "instead of (+ Gen.)" },
      { german: "Erfahrung", article: "die", plural: "Erfahrungen", english: "experience" },
    ],
    grammarRules: [
      "Genitive relative pronouns: 'dessen' (whose, masc./neut.) and 'deren' (whose, fem./plural).",
      "Always set off relative clauses with commas on BOTH sides if embedded inside a main clause.",
    ],
    commonMistakes: [
      {
        wrong: "Die Stadt, in der ich wohne dort, ist schön.",
        right: "Die Stadt, in der ich wohne, ist schön.",
        why: "Do not repeat 'dort' inside a relative clause — 'in der' already replaces it.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Fill in: 'Die Nachbarn, mit ___ wir sprechen, sind sehr freundlich.'",
        answer: "denen",
        hint: "Dative plural relative pronoun.",
      },
    ],
    relatedQuizIds: ["quiz-26", "quiz-29"],
  },
  {
    id: "lesson-b1-02",
    number: 14,
    level: "B1",
    topic: "Passive Voice & Infinitive Clauses",
    title: "Passive Voice & Infinitive Clauses (um...zu, ohne...zu)",
    estimatedMinutes: 16,
    intro:
      "Describe processes with the passive voice (werden + Partizip II) and express purpose or conditions using zu-infinitive clauses.",
    explanation: [
      "Use the Vorgangspassiv ('werden' + Partizip II) when the action or recipient matters more than who performs it: 'Das Paket wird morgen geliefert.' In simple past: 'wurde geliefert'. In Perfekt: 'ist geliefert worden'.",
      "Infinitive clauses with 'zu' follow expressions like 'Ich habe vor, ...', 'Es ist wichtig, ...', or 'Ich hoffe, ...'. With separable verbs, insert 'zu' between prefix and stem: 'anzufangen', 'mitzubringen'.",
      "Use 'um ... zu' (in order to), 'ohne ... zu' (without -ing), and 'anstatt ... zu' (instead of -ing) ONLY when both clauses share the same subject!",
    ],
    examples: [
      {
        german: "Die Unterlagen werden bis Freitag geprüft.",
        english: "The documents are being reviewed by Friday.",
      },
      {
        german: "Ich lerne jeden Tag, um mein Deutsch zu verbessern.",
        english: "I study every day in order to improve my German.",
      },
      {
        german: "Er ging aus dem Haus, ohne sich zu verabschieden.",
        english: "He left the house without saying goodbye.",
      },
    ],
    vocabulary: [
      { german: "liefern", english: "to deliver" },
      { german: "prüfen", english: "to check / examine" },
      { german: "verbessern", english: "to improve" },
      { german: "beantragen", english: "to apply for (official)" },
      { german: "vorhaben", english: "to intend / plan to" },
    ],
    grammarRules: [
      "If the two clauses have DIFFERENT subjects, use 'damit' (so that) instead of 'um ... zu': 'Ich spreche langsam, damit du alles verstehst.'",
      "Never use 'zu' after modal verbs ('Ich muss arbeiten', NOT 'zu arbeiten').",
    ],
    commonMistakes: [
      {
        wrong: "Ich gehe einkaufen für Brot zu kaufen.",
        right: "Ich gehe einkaufen, um Brot zu kaufen.",
        why: "Purpose with an infinitive uses 'um ... zu', never 'für ... zu'.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Convert to Passive (Present): 'Man baut hier ein Museum.'",
        answer: "Hier wird ein Museum gebaut.",
        hint: "Use 'wird' + Partizip II ('gebaut').",
      },
    ],
    relatedQuizIds: ["quiz-27", "quiz-33"],
  },
  {
    id: "lesson-b1-03",
    number: 15,
    level: "B1",
    topic: "Konjunktiv II & Indirect Questions",
    title: "Polite Requests, Hypotheticals & Indirect Questions",
    estimatedMinutes: 15,
    intro:
      "Speak tactfully using Konjunktiv II (könnten, hätten, wären, würden) and embed polite indirect questions with ob and W-words.",
    explanation: [
      "Konjunktiv II lets you soften requests ('Könnten Sie das wiederholen?'), express wishes ('Ich wäre gern am Meer'), and give friendly advice ('Du solltest weniger arbeiten').",
      "Indirect questions embed a question inside a polite starter phrase such as 'Können Sie mir sagen, ...?' or 'Ich weiß nicht, ...'. Because they are subordinate clauses, the conjugated verb goes to the END!",
      "For yes/no indirect questions, use 'ob' (whether/if): 'Wissen Sie, ob der Bus schon abgefahren ist?' For W-questions, keep the W-word: 'Können Sie mir sagen, wo der Ausgang ist?'",
    ],
    examples: [
      {
        german: "Wenn ich ein Auto hätte, würde ich ans Meer fahren.",
        english: "If I had a car, I would drive to the sea.",
      },
      {
        german: "Entschuldigen Sie, wissen Sie, wann der nächste Zug fährt?",
        english: "Excuse me, do you know when the next train leaves?",
      },
    ],
    vocabulary: [
      { german: "sollten", english: "should / ought to" },
      { german: "empfehlen", english: "to recommend" },
      { german: "Auskunft", article: "die", plural: "Auskünfte", english: "information (desk)" },
      { german: "Wunsch", article: "der", plural: "Wünsche", english: "wish" },
    ],
    grammarRules: [
      "Always distinguish 'ob' (indirect yes/no question = whether) from 'wenn' (condition/time = if/when).",
      "In Konjunktiv II, avoid saying 'würde haben' or 'würde sein' — use 'hätte' and 'wäre'.",
    ],
    commonMistakes: [
      {
        wrong: "Können Sie mir sagen, wie spät ist es?",
        right: "Können Sie mir sagen, wie spät es ist?",
        why: "Indirect questions are subordinate clauses, so the verb 'ist' moves to the end.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Embed as indirect question: 'Kommt der Zug pünktlich?' -> 'Ich frage mich, ___ ...'",
        answer: "ob der Zug pünktlich kommt.",
        hint: "Yes/no indirect questions use 'ob' + verb at the end.",
      },
    ],
    relatedQuizIds: ["quiz-28", "quiz-35"],
  },
  {
    id: "lesson-b1-04",
    number: 16,
    level: "B1",
    topic: "Connectors & Past Tense Combinations",
    title: "obwohl, trotzdem, deshalb & Plusquamperfekt",
    estimatedMinutes: 15,
    intro:
      "Link contrasting and causal ideas fluently and sequence earlier past events with Plusquamperfekt and nachdem.",
    explanation: [
      "Concessive contrast can be expressed either with subordinating 'obwohl' (verb at end: 'Obwohl es regnet, gehe ich raus') or adverbial 'trotzdem' (verb right after: 'Es regnet; trotzdem gehe ich raus').",
      "Cause and consequence use 'weil / da' (reason, verb-final) vs. 'deshalb / daher / deswegen' (consequence, verb immediately after).",
      "To show that one past action happened BEFORE another past action, use the Plusquamperfekt (hatte/war + Partizip II) together with 'nachdem': 'Nachdem ich gegessen hatte, ging ich spazieren.'",
    ],
    examples: [
      {
        german: "Obwohl die Prüfung schwer war, hat er sie bestanden.",
        english: "Although the exam was difficult, he passed it.",
      },
      {
        german: "Der Wecker hat nicht geklingelt; deshalb bin ich zu spät aufgewacht.",
        english: "The alarm didn't ring; therefore I woke up too late.",
      },
      {
        german: "Nachdem wir das Museum besucht hatten, tranken wir einen Kaffee.",
        english: "After we had visited the museum, we drank a coffee.",
      },
    ],
    vocabulary: [
      { german: "obwohl", english: "although (verb-final)" },
      { german: "trotzdem", english: "nevertheless (inversion)" },
      { german: "deshalb", english: "therefore (inversion)" },
      { german: "nachdem", english: "after (with tense shift)" },
      { german: "bevor", english: "before (verb-final)" },
    ],
    grammarRules: [
      "Sequence of tenses with 'nachdem': Plusquamperfekt in the 'nachdem' clause + Präteritum/Perfekt in the main clause.",
      "Never start a sentence with 'denn' — 'denn' only connects two main clauses in the middle.",
    ],
    commonMistakes: [
      {
        wrong: "Es regnete, trotzdem wir gingen spazieren.",
        right: "Es regnete, trotzdem gingen wir spazieren.",
        why: "'trotzdem' is an adverb in Position 1, so the verb 'gingen' must take Position 2.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Choose the connector for verb-at-end: '___ ich müde war, arbeitete ich weiter.'",
        answer: "Obwohl",
        hint: "Since 'war' is at the end, choose the subordinating conjunction.",
      },
    ],
    relatedQuizIds: ["quiz-30", "quiz-31"],
  },
  {
    id: "lesson-b1-05",
    number: 17,
    level: "B1",
    topic: "Formal & Informal Communication, Emails & Job Applications",
    title: "Writing Formal Emails, Letters & Job Applications",
    estimatedMinutes: 14,
    intro:
      "Use appropriate salutations, closings, and polite phrasing for workplace emails, customer inquiries, and Bewerbungen.",
    explanation: [
      "Formal German emails begin with 'Sehr geehrte Frau [Nachname],' or 'Sehr geehrter Herr [Nachname],' (if unknown: 'Sehr geehrte Damen und Herren,'). Note the comma! The first word of the email body starts with a lowercase letter unless it's a noun or 'Ich'.",
      "Informal emails to friends start with 'Liebe Anna,' / 'Lieber Tom,' and end with 'Viele Grüße' or 'Liebe Grüße'. Formal messages end with 'Mit freundlichen Grüßen' (with no comma after it!).",
      "When applying for a job (Bewerbung), state the position you are applying for ('Hiermit bewerbe ich mich um die Stelle als...'), highlight relevant experience, and ask politely for an interview.",
    ],
    examples: [
      {
        german: "Sehr geehrte Frau Becker, vielen Dank für Ihre schnelle Rückmeldung.",
        english: "Dear Ms. Becker, thank you very much for your quick reply.",
      },
      {
        german: "Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen.",
        english: "I would be very pleased to receive an invitation to a personal interview.",
      },
    ],
    vocabulary: [
      { german: "Bewerbung", article: "die", plural: "Bewerbungen", english: "job application" },
      { german: "Lebenslauf", article: "der", plural: "Lebensläufe", english: "CV / résumé" },
      { german: "Anhang", article: "der", plural: "Anhänge", english: "attachment" },
      { german: "Rückmeldung", article: "die", plural: "Rückmeldungen", english: "reply / feedback" },
      { german: "Stellenanzeige", article: "die", plural: "Stellenanzeigen", english: "job advertisement" },
    ],
    grammarRules: [
      "In formal salutations: 'Sehr geehrter Herr...' (masculine -er) vs. 'Sehr geehrte Frau...' (feminine -e).",
      "Do NOT put a comma after 'Mit freundlichen Grüßen' in German correspondence.",
    ],
    commonMistakes: [
      {
        wrong: "Sehr geehrte Herr Müller,",
        right: "Sehr geehrter Herr Müller,",
        why: "'Herr' is masculine, so the adjective 'geehrt' requires the masculine ending '-er'.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Write the standard formal closing for a German business email:",
        answer: "Mit freundlichen Grüßen",
        hint: "No comma at the end!",
      },
    ],
    relatedQuizIds: ["quiz-34"],
  },
  {
    id: "lesson-b1-06",
    number: 18,
    level: "B1",
    topic: "Discussions, Opinions & Reading Comprehension",
    title: "Expressing Opinions & Reading Longer German Texts",
    estimatedMinutes: 15,
    intro:
      "Learn strategies for B1 reading texts (Lesen) and natural phrases to agree, disagree, and weigh pros and cons.",
    explanation: [
      "When reading longer B1 texts (news articles, blog posts, announcements), skim first for the main topic, then scan for key connectors ('jedoch', 'außerdem', 'einerseits ... andererseits') that signal shifts in argument.",
      "To share your opinion naturally in German discussions, use starters like 'Meiner Meinung nach...' (In my opinion — followed immediately by the verb!), 'Ich bin der Ansicht, dass...', or 'Ein Vorteil ist, dass...'.",
      "To disagree politely, say 'Da bin ich anderer Meinung' or 'Das sehe ich etwas anders, weil...'.",
    ],
    examples: [
      {
        german: "Meiner Meinung nach sollte man jeden Tag ein paar Minuten lesen.",
        english: "In my opinion, one should read a few minutes every day.",
        note: "Verb 'sollte' comes right after 'Meiner Meinung nach'.",
      },
      {
        german: "Einerseits spart Homeoffice Zeit, andererseits fehlt manchmal der persönliche Kontakt.",
        english: "On the one hand working from home saves time; on the other hand personal contact is sometimes missing.",
      },
    ],
    vocabulary: [
      { german: "Meinung", article: "die", plural: "Meinungen", english: "opinion" },
      { german: "Vorteil", article: "der", plural: "Vorteile", english: "advantage" },
      { german: "Nachteil", article: "der", plural: "Nachteile", english: "disadvantage" },
      { german: "einerseits ... andererseits", english: "on one hand ... on the other hand" },
      { german: "zustimmen", english: "to agree (+ Dat.)" },
    ],
    grammarRules: [
      "'Meiner Meinung nach' fills Position 1, so the conjugated verb follows immediately ('Meiner Meinung nach ist das richtig').",
      "'Ich stimme dir zu' uses Dative ('dir') with separable 'zustimmen'.",
    ],
    commonMistakes: [
      {
        wrong: "In meiner Meinung, das ist gut.",
        right: "Meiner Meinung nach ist das gut.",
        why: "German uses 'Meiner Meinung nach' (postposition 'nach' + Dative) and V2 word order.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Complete: '___ Meinung nach ist das Projekt erfolgreich.'",
        answer: "Meiner",
        hint: "Dative feminine form of 'mein'.",
      },
    ],
    relatedQuizIds: ["quiz-32"],
  },
];

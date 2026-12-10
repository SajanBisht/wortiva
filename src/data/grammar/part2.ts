import { GrammarTopic } from "@/types";

export const GRAMMAR_B1_B2: GrammarTopic[] = [
  {
    id: "gram-relative-clauses",
    title: "Relative Clauses & Relative Pronouns",
    level: "B1",
    difficulty: "Medium",
    summary:
      "Connect nouns to descriptive clauses using der/die/das/den/dem/dessen/deren and send the conjugated verb to the end.",
    explanation: [
      "A relative pronoun gets its GENDER and NUMBER from the noun it refers back to (antecedent), and its CASE from its grammatical role inside the relative clause.",
      "Except for Dative Plural ('denen') and Genitive ('dessen' / 'deren'), relative pronouns look identical to definite articles.",
      "Relative clauses are always set off by commas, and their conjugated verb goes to the very end.",
    ],
    tables: [
      {
        title: "Relative Pronouns Table",
        headers: ["Case", "Masculine", "Feminine", "Neuter", "Plural"],
        rows: [
          ["Nominative", "der", "die", "das", "die"],
          ["Accusative", "den", "die", "das", "die"],
          ["Dative", "dem", "der", "dem", "denen"],
          ["Genitive", "dessen", "deren", "dessen", "deren"],
        ],
      },
    ],
    examples: [
      {
        german: "Der Kollege, mit dem ich arbeite, kommt aus Wien.",
        english: "The colleague whom I work with comes from Vienna.",
        highlight: "dem (Masc. for Kollege + Dative after 'mit')",
      },
      {
        german: "Das ist die Stadt, deren Geschichte mich fasziniert.",
        english: "That is the city whose history fascinates me.",
        highlight: "deren (Genitive feminine)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Die Freunde, mit die ich reise, sind lustig.",
        right: "Die Freunde, mit denen ich reise, sind lustig.",
        explanation: "'mit' requires the Dative case, and the Dative plural relative pronoun is 'denen'.",
      },
    ],
    practiceExercises: [
      {
        question: "Das Buch, ___ auf dem Tisch liegt, gehört mir.",
        options: ["der", "die", "das", "dem"],
        answer: "das",
        explanation: "'Buch' is neuter and is the subject of 'liegt' (Nominative), so use 'das'.",
      },
    ],
    relatedQuizIds: ["quiz-26", "quiz-35"],
  },
  {
    id: "gram-passive-voice",
    title: "Passive Voice (Vorgangspassiv & Zustandspassiv)",
    level: "B1",
    difficulty: "Medium",
    summary:
      "Focus on actions and results using werden + Partizip II (process passive) and sein + Partizip II (statal passive).",
    explanation: [
      "The process passive (Vorgangspassiv) uses 'werden' + Partizip II to describe an ongoing action where the doer is unknown or secondary.",
      "To name the agent/doer, use 'von + Dative' for people/organizations or 'durch + Accusative' for means/causes.",
      "In B2, distinguish Vorgangspassiv ('Die Tür wird geöffnet' — is being opened) from Zustandspassiv ('Die Tür ist geöffnet' — is in an open state).",
    ],
    tables: [
      {
        title: "Passive Voice Tenses (example: bauen -> gebaut)",
        headers: ["Tense", "Structure", "German Example"],
        rows: [
          ["Präsens Passiv", "wird + Partizip II", "Das Haus wird gebaut."],
          ["Präteritum Passiv", "wurde + Partizip II", "Das Haus wurde gebaut."],
          ["Perfekt Passiv", "ist + Partizip II + worden", "Das Haus ist gebaut worden."],
          ["Modal + Passiv", "muss/kann + Partizip II + werden", "Das Haus muss gebaut werden."],
        ],
      },
    ],
    examples: [
      {
        german: "Die E-Mail wurde von der Sekretärin verschickt.",
        english: "The email was sent by the secretary.",
        highlight: "wurde ... verschickt",
      },
      {
        german: "Der Bericht muss bis Freitag abgegeben werden.",
        english: "The report must be handed in by Friday.",
        highlight: "muss ... abgegeben werden",
      },
    ],
    commonMistakes: [
      {
        wrong: "Das Auto ist gestern repariert geworden.",
        right: "Das Auto ist gestern repariert worden.",
        explanation: "In the Perfekt Passive, the past participle of 'werden' drops 'ge-' and becomes 'worden'.",
      },
    ],
    practiceExercises: [
      {
        question: "Hier ___ seit Monaten eine neue Brücke gebaut.",
        options: ["ist", "wird", "hat", "wurden"],
        answer: "wird",
        explanation: "An ongoing process in the present uses 'wird + Partizip II'.",
      },
    ],
    relatedQuizIds: ["quiz-27", "quiz-41"],
  },
  {
    id: "gram-konjunktiv-ii",
    title: "Konjunktiv II: Polite Requests, Wishes & Hypotheticals",
    level: "B1",
    difficulty: "Medium",
    summary:
      "Express politeness, unreal conditions, and past regrets with würde + Infinitive, wäre, hätte, könnte, and past Konjunktiv II.",
    explanation: [
      "Use Konjunktiv II for polite requests ('Könnten Sie mir helfen?'), hypothetical wishes ('Wenn ich mehr Zeit hätte...'), and advice ('Du solltest mehr schlafen').",
      "For 'sein', 'haben', and modal verbs, always use the one-word Konjunktiv II forms (wäre, hätte, könnte, müsste, dürfte, sollte). For most other verbs, use 'würde + Infinitive'.",
      "At B2, express unreal past situations with 'hätte/wäre + Partizip II' ('Wenn ich das gewusst hätte, wäre ich früher gekommen').",
    ],
    tables: [
      {
        title: "Core Konjunktiv II Forms",
        headers: ["Pronoun", "sein -> wäre", "haben -> hätte", "können -> könnte", "werden -> würde"],
        rows: [
          ["ich", "wäre", "hätte", "könnte", "würde"],
          ["du", "wär(e)st", "hättest", "könntest", "würdest"],
          ["er / sie / es", "wäre", "hätte", "könnte", "würde"],
          ["wir", "wären", "hätten", "könnten", "würden"],
          ["ihr", "wär(e)t", "hättet", "könntet", "würdet"],
          ["sie / Sie", "wären", "hätten", "könnten", "würden"],
        ],
      },
    ],
    examples: [
      {
        german: "Wenn ich fließend Deutsch spräche, würde ich in Zürich arbeiten.",
        english: "If I spoke German fluently, I would work in Zurich.",
        highlight: "würde ... arbeiten",
      },
      {
        german: "Hätten Sie einen Moment Zeit für mich?",
        english: "Would you have a moment for me?",
        highlight: "Hätten Sie",
      },
    ],
    commonMistakes: [
      {
        wrong: "Wenn ich reich würde sein, kaufe ich ein Haus.",
        right: "Wenn ich reich wäre, würde ich ein Haus kaufen.",
        explanation: "Never use 'würde sein'; use 'wäre'. Both halves of a hypothetical condition must be in Konjunktiv II.",
      },
    ],
    practiceExercises: [
      {
        question: "Wenn wir mehr Zeit ___, ___ wir länger bleiben.",
        options: ["haben / können", "hätten / könnten", "hatten / konnten", "hätten / werden"],
        answer: "hätten / könnten",
        explanation: "Hypothetical conditions require Konjunktiv II in both clauses ('hätten' and 'könnten').",
      },
    ],
    relatedQuizIds: ["quiz-28", "quiz-36"],
  },
  {
    id: "gram-genitive-prepositions",
    title: "Genitive Case & Advanced Prepositions",
    level: "B1",
    difficulty: "Hard",
    summary:
      "Express cause, time, and contrast with während, wegen, trotz, statt, innerhalb, and außerhalb.",
    explanation: [
      "The Genitive case marks possession ('das Büro des Chefs') and follows key B1/B2 prepositions: während (during), wegen (because of), trotz (despite), statt/anstatt (instead of), innerhalb (within), außerhalb (outside).",
      "Masculine and neuter nouns take '-s' or '-es' in the Genitive singular (single-syllable nouns usually prefer '-es', e.g., 'des Tages', 'des Wetters'). Feminine and plural nouns take 'der' with no noun ending.",
    ],
    tables: [
      {
        title: "Common Genitive Prepositions",
        headers: ["Preposition", "Meaning", "Example"],
        rows: [
          ["wegen", "because of", "Wegen des starken Regens bleiben wir drinnen."],
          ["trotz", "despite", "Trotz der Kälte gingen sie spazieren."],
          ["während", "during", "Während des Kurses sprechen wir nur Deutsch."],
          ["statt / anstatt", "instead of", "Statt eines Autos kauft er ein E-Bike."],
        ],
      },
    ],
    examples: [
      {
        german: "Trotz des Staus kamen alle rechtzeitig an.",
        english: "Despite the traffic jam, everyone arrived on time.",
        highlight: "des Staus (Gen. Masc.)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Trotz das schlechte Wetter gehen wir raus.",
        right: "Trotz des schlechten Wetters gehen wir raus.",
        explanation: "In formal standard German, 'trotz' requires the Genitive case ('des schlechten Wetters').",
      },
    ],
    practiceExercises: [
      {
        question: "Während ___ Urlaubs habe ich viel gelesen. (der Urlaub)",
        options: ["dem", "den", "des", "der"],
        answer: "des",
        explanation: "'während' governs the Genitive case; masculine 'der Urlaub' becomes 'des Urlaubs'.",
      },
    ],
    relatedQuizIds: ["quiz-29", "quiz-35"],
  },
  {
    id: "gram-connectors-word-order",
    title: "Connectors: Subordinating, Coordinating & Adverbial",
    level: "B1",
    difficulty: "Medium",
    summary:
      "Contrast obwohl, trotzdem, deshalb, allerdings, sowohl...als auch, and je...desto with exact word order.",
    explanation: [
      "German connectors fall into three structural groups based on where they place the conjugated verb:",
      "1. Coordinating conjunctions (und, aber, oder, denn, sondern) occupy Position 0 — regular Subject + Verb order follows.",
      "2. Conjunctive adverbs (deshalb, trotzdem, allerdings, außerdem, jedoch) occupy Position 1 (or mid-field) — when at the start, the VERB comes immediately next (inversion!).",
      "3. Subordinating conjunctions (weil, obwohl, während, falls, sodass, damit) send the conjugated verb to the END of the clause.",
    ],
    tables: [
      {
        title: "Connector Position Rules",
        headers: ["Type", "Examples", "Verb Position", "Example Sentence"],
        rows: [
          ["Coordinating (Pos. 0)", "denn, aber, oder", "Position 2 after subject", "Ich lerne, denn es macht Spaß."],
          ["Adverbial (Pos. 1)", "deshalb, trotzdem, daher", "Immediately after connector", "Es regnet, trotzdem gehe ich raus."],
          ["Subordinating", "obwohl, weil, damit, falls", "End of clause", "Ich gehe raus, obwohl es regnet."],
        ],
      },
    ],
    examples: [
      {
        german: "Er war krank; trotzdem hat er die Präsentation vorbereitet.",
        english: "He was sick; nevertheless he prepared the presentation.",
        highlight: "trotzdem hat er (Verb immediately after trotzdem)",
      },
      {
        german: "Je mehr man übt, desto sicherer spricht man.",
        english: "The more one practices, the more confidently one speaks.",
        highlight: "Je ... desto",
      },
    ],
    commonMistakes: [
      {
        wrong: "Es war spät, deshalb ich bin nach Hause gegangen.",
        right: "Es war spät, deshalb bin ich nach Hause gegangen.",
        explanation: "'deshalb' fills Position 1 of the second clause, so the verb 'bin' must come right after it.",
      },
    ],
    practiceExercises: [
      {
        question: "___ es stark schneit, fährt der Zug pünktlich.",
        options: ["Trotzdem", "Obwohl", "Deshalb", "Denn"],
        answer: "Obwohl",
        explanation: "The verb 'schneit' is at the end of the clause, requiring the subordinating conjunction 'Obwohl'.",
      },
    ],
    relatedQuizIds: ["quiz-30", "quiz-43"],
  },
  {
    id: "gram-nominalization",
    title: "Nominalization & Verbal vs. Nominal Style",
    level: "B2",
    difficulty: "Hard",
    summary:
      "Transform verbal clauses into concise formal noun phrases using nominalized infinitives, -ung/-heit/-keit nouns, and prepositional expressions.",
    explanation: [
      "Formal, academic, and professional German frequently condenses subordinate clauses into noun phrases (Nominalisierung). For example, 'weil der Strom ausgefallen ist' becomes 'aufgrund des Stromausfalls'.",
      "Any German infinitive can become a neuter noun simply by capitalizing it ('das Lesen', 'beim Schreiben', 'zum Lernen').",
      "Common nominal suffixes include -ung (die Planung), -heit/-keit (die Sicherheit, die Möglichkeit), and -tion (die Organisation) — all of which are feminine.",
    ],
    tables: [
      {
        title: "Verbal Style vs. Nominal Style",
        headers: ["Verbal Clause (Subordinate)", "Nominal Phrase (Preposition + Noun)"],
        rows: [
          ["Weil die Preise steigen, ...", "Aufgrund der steigenden Preise ..."],
          ["Obwohl das Wetter schlecht war, ...", "Trotz des schlechten Wetters ..."],
          ["Bevor der Vertrag unterschrieben wird, ...", "Vor der Unterschrift des Vertrags ..."],
          ["Während man diskutiert, ...", "Während der Diskussion ..."],
        ],
      },
    ],
    examples: [
      {
        german: "Beim Durchlesen des Textes fiel mir ein Fehler auf.",
        english: "While reading through the text, I noticed an error.",
        highlight: "Beim Durchlesen (bei dem + nominalized infinitive)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Vor dem abfahren des Zuges...",
        right: "Vor der Abfahrt des Zuges... / Vor dem Abfahren des Zuges...",
        explanation: "Nominalized verbs and derived nouns must always be capitalized.",
      },
    ],
    practiceExercises: [
      {
        question: "Convert 'weil die Nachfrage wächst' into nominal style: '___ der wachsenden Nachfrage...'",
        options: ["Trotz", "Aufgrund", "Während", "Ohne"],
        answer: "Aufgrund",
        explanation: "'weil' expresses cause, which corresponds to 'aufgrund' (+ Genitive) in nominal style.",
      },
    ],
    relatedQuizIds: ["quiz-40", "quiz-44"],
  },
  {
    id: "gram-participles-attributes",
    title: "Participle I & II as Adjectives and Extended Attributes",
    level: "B2",
    difficulty: "Hard",
    summary:
      "Use Partizip I (-end) for active/ongoing actions and Partizip II for completed/passive states before nouns.",
    explanation: [
      "Participle I (Infinitive + -d, e.g., 'lachend', 'wartend') acts as an active, ongoing adjective: 'das lachende Kind' (the laughing child).",
      "Participle II (e.g., 'geschrieben', 'gelöst') acts as a passive or completed adjective: 'der geschriebene Brief' (the written letter).",
      "In formal B2 German, modifiers can precede the participle between the article and the noun (erweitertes Partizipialattribut): 'das gestern von uns besprochene Thema'.",
    ],
    tables: [
      {
        title: "Partizip I vs. Partizip II Attribute Comparison",
        headers: ["Participle Type", "Meaning", "Example", "Relative Clause Equivalent"],
        rows: [
          ["Partizip I (active)", "currently doing", "der ankommende Zug", "der Zug, der ankommt"],
          ["Partizip II (passive)", "has been done", "die gelöste Aufgabe", "die Aufgabe, die gelöst wurde"],
          ["Extended Partizip II", "complex modifier", "das oft zitierte Buch", "das Buch, das oft zitiert wird"],
        ],
      },
    ],
    examples: [
      {
        german: "Die im letzten Jahr eingeführte Regelung gilt ab sofort.",
        english: "The regulation introduced last year applies immediately.",
        highlight: "Die im letzten Jahr eingeführte Regelung",
      },
    ],
    commonMistakes: [
      {
        wrong: "Die gekommende Gäste warten draußen.",
        right: "Die angekommenen Gäste warten draußen.",
        explanation: "Completed arrival uses Partizip II ('angekommen' + '-en'), not a hybrid form.",
      },
    ],
    practiceExercises: [
      {
        question: "Das ___ Kind schläft ruhig. (weinen -> no longer crying? No, 'the sleeping child' -> schlafen)",
        options: ["geschlafene", "schlafende", "schlafend", "geschlafen"],
        answer: "schlafende",
        explanation: "Ongoing active action ('the child that is sleeping') uses Partizip I + adjective ending: 'schlafende'.",
      },
    ],
    relatedQuizIds: ["quiz-37", "quiz-45"],
  },
  {
    id: "gram-verb-prepositions",
    title: "Fixed Verb-Preposition Combinations & Pronominal Adverbs",
    level: "B2",
    difficulty: "Medium",
    summary:
      "Master essential B1/B2 verbs with fixed prepositions (warten auf, sich interessieren für, achten auf) and da(r)- / wo(r)- compounds.",
    explanation: [
      "Many German verbs pair with a specific preposition whose case must be memorized (e.g., 'warten auf + Akk.', 'teilnehmen an + Dat.', 'sich freuen über/auf + Akk.').",
      "When referring to a THING or clause (not a person!), combine 'da-' (or 'dar-' before a vowel) with the preposition: 'Ich warte darauf' (I am waiting for it). For questions about things, use 'wo(r)-': 'Worauf wartest du?'",
      "When referring to a PERSON, do NOT use da-/wo-; use preposition + pronoun instead: 'Ich warte auf ihn' / 'Auf wen wartest du?'",
    ],
    tables: [
      {
        title: "High-Frequency Verb + Preposition Pairs",
        headers: ["Verb + Preposition", "Case", "Pronominal Adverb", "Meaning"],
        rows: [
          ["warten auf", "Accusative", "darauf / worauf", "to wait for"],
          ["sich interessieren für", "Accusative", "dafür / wofür", "to be interested in"],
          ["teilnehmen an", "Dative", "daran / woran", "to participate in"],
          ["abhängen von", "Dative", "davon / wovon", "to depend on"],
          ["sich erinnern an", "Accusative", "daran / woran", "to remember"],
          ["sich beschweren über", "Accusative", "darüber / worüber", "to complain about"],
        ],
      },
    ],
    examples: [
      {
        german: "Worüber diskutiert ihr? — Wir diskutieren über das neue Gesetz.",
        english: "What are you discussing? — We are discussing the new law.",
        highlight: "Worüber (for a topic/thing)",
      },
      {
        german: "Ich freue mich darauf, dich bald wiederzusehen.",
        english: "I am looking forward to seeing you again soon.",
        highlight: "darauf (anticipating an infinitive/dass clause)",
      },
    ],
    commonMistakes: [
      {
        wrong: "Worauf wartest du? — Ich warte auf meine Schwester, darauf warte ich.",
        right: "Auf wen wartest du? — Ich warte auf meine Schwester.",
        explanation: "Use 'auf wen' / 'auf sie' for people, and 'worauf' / 'darauf' only for things or ideas.",
      },
    ],
    practiceExercises: [
      {
        question: "___ nimmst du nächste Woche teil? — Am Deutschkurs.",
        options: ["Auf was", "Woran", "Daran", "Mit wem"],
        answer: "Woran",
        explanation: "'teilnehmen an' uses 'an'; asking about a thing/event takes 'wo + r + an' = 'Woran'.",
      },
    ],
    relatedQuizIds: ["quiz-36", "quiz-38", "quiz-45"],
  },
];

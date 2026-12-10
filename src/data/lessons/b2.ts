import { Lesson } from "@/types";

export const LESSONS_B2: Lesson[] = [
  {
    id: "lesson-b2-01",
    number: 19,
    level: "B2",
    topic: "Advanced Passive & Konjunktiv II Past",
    title: "Statal Passive, Passive Alternatives & Past Hypotheticals",
    estimatedMinutes: 16,
    intro:
      "Distinguish Vorgangspassiv from Zustandspassiv, express passive meaning with 'sich lassen + Infinitive', and form past unreal conditionals.",
    explanation: [
      "While Vorgangspassiv ('Das Fenster wird geschlossen' = is being closed) describes a process, Zustandspassiv ('Das Fenster ist geschlossen' = is closed) describes the resulting state.",
      "German also uses elegant passive alternatives: 'sich lassen + Infinitive' ('Das Problem lässt sich leicht lösen' = can be solved), 'sein + zu + Infinitive' ('Die Aufgabe ist bis morgen zu erledigen' = must be completed), and '-bar' adjectives ('machbar', 'bezahlbar').",
      "For unreal past conditionals and regrets, Konjunktiv II of the past uses 'hätte' or 'wäre' + Partizip II: 'Wenn ich früher losgefahren wäre, hätte ich den Zug nicht verpasst.'",
    ],
    examples: [
      {
        german: "Die Tür ist seit 18 Uhr abgeschlossen.",
        english: "The door has been locked since 6 p.m. (state).",
      },
      {
        german: "Diese Frage lässt sich nicht so einfach beantworten.",
        english: "This question cannot be answered so easily.",
      },
      {
        german: "Hätten wir das vorher gewusst, hätten wir anders entschieden.",
        english: "Had we known that beforehand, we would have decided differently.",
      },
    ],
    vocabulary: [
      { german: "erledigen", english: "to take care of / complete" },
      { german: "sich lassen", english: "can be (done) [passive alternative]" },
      { german: "umsetzbar", english: "feasible / implementable" },
      { german: "verpassen", english: "to miss (a train/chance)" },
    ],
    grammarRules: [
      "Notice omitted 'wenn' in formal past conditionals: 'Wäre ich dort gewesen, hätte ich geholfen' (verb-first in the conditional clause, 'so/dann' or verb-first in main clause).",
      "'ist zu + Infinitive' can mean either 'can be' or 'must be' depending on context.",
    ],
    commonMistakes: [
      {
        wrong: "Das Problem lässt sich leicht gelöst.",
        right: "Das Problem lässt sich leicht lösen.",
        why: "'sich lassen' always takes an Infinitive ('lösen'), never a Partizip II.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Rewrite with 'sich lassen': 'Das Gerät kann leicht repariert werden.'",
        answer: "Das Gerät lässt sich leicht reparieren.",
        hint: "Subject + lässt sich + adverb + infinitive.",
      },
    ],
    relatedQuizIds: ["quiz-36", "quiz-41"],
  },
  {
    id: "lesson-b2-02",
    number: 20,
    level: "B2",
    topic: "Nominalization & Participle Constructions",
    title: "Nominalization & Extended Participial Attributes",
    estimatedMinutes: 16,
    intro:
      "Read and produce dense academic and journalistic German using nominal style and Partizip I/II modifiers.",
    explanation: [
      "Formal German packs information tightly by turning clauses into noun phrases: 'Nachdem der Vertrag geprüft wurde' -> 'Nach Prüfung des Vertrags'. Key prepositions include 'aufgrund', 'infolge', 'angesichts', 'bezüglich', and 'zwecks'.",
      "Participle I (verb + -d, e.g. 'wachsend') expresses active ongoing actions; Participle II ('entwickelt') expresses completed passive actions. Both decline like normal adjectives before a noun.",
      "Extended participial attributes insert prepositional phrases or adverbs between the article and the participle: 'eine seit Jahren diskutierte Reform' (= eine Reform, die seit Jahren diskutiert wird).",
    ],
    examples: [
      {
        german: "Aufgrund der steigenden Energiekosten suchen viele Haushalte nach Alternativen.",
        english: "Due to rising energy costs, many households are looking for alternatives.",
      },
      {
        german: "Das von Experten entwickelte Konzept wurde gestern vorgestellt.",
        english: "The concept developed by experts was presented yesterday.",
      },
    ],
    vocabulary: [
      { german: "aufgrund", english: "due to / on account of (+ Gen.)" },
      { german: "angesichts", english: "in view of (+ Gen.)" },
      { german: "infolge", english: "as a result of (+ Gen.)" },
      { german: "Konzept", article: "das", plural: "Konzepte", english: "concept" },
      { german: "Maßnahme", article: "die", plural: "Maßnahmen", english: "measure / action" },
    ],
    grammarRules: [
      "When reading an extended participial attribute, locate the article first, jump to the NOUN at the end, and then read the modifier backward!",
      "Always pair the right preposition with nominalization: 'weil' -> 'wegen/aufgrund', 'obwohl' -> 'trotz/ungeachtet', 'während' -> 'während', 'wenn' -> 'bei'.",
    ],
    commonMistakes: [
      {
        wrong: "Der gestern geschriebene Brief von mir...",
        right: "Der gestern von mir geschriebene Brief...",
        why: "In an extended attribute, all modifiers ('gestern von mir') must sit BEFORE the participle ('geschriebene').",
      },
    ],
    practiceExercises: [
      {
        prompt: "Form Partizip I + adjective ending: 'die ___ Bevölkerung' (wachsen, Nom. fem.)",
        answer: "wachsende",
        hint: "wachsend + -e.",
      },
    ],
    relatedQuizIds: ["quiz-37", "quiz-40"],
  },
  {
    id: "lesson-b2-03",
    number: 21,
    level: "B2",
    topic: "Advanced Connectors & Two-Part Conjunctions",
    title: "Complex Subordinate Clauses & Double Connectors",
    estimatedMinutes: 15,
    intro:
      "Elevate argumentative flow with double connectors (sowohl...als auch, weder...noch, je...desto) and nuanced B2 conjunctions.",
    explanation: [
      "Double connectors create balanced, persuasive sentences: 'sowohl ... als auch' (both ... and), 'weder ... noch' (neither ... nor), 'entweder ... oder' (either ... or), 'nicht nur ... sondern auch' (not only ... but also), and 'zwar ..., aber ...' (admittedly ..., but ...).",
      "Proportional comparisons use 'je + comparative (verb-final), desto/umso + comparative (verb immediately after!)': 'Je länger man übt, desto flüssiger spricht man.'",
      "Temporal and modal B2 connectors include 'indem' (by -ing), 'sofern' (provided that), 'während' (whereas — contrastive), and 'zumal' (especially since).",
    ],
    examples: [
      {
        german: "Je intensiver man sich vorbereitet, desto ruhiger geht man in die Prüfung.",
        english: "The more intensively one prepares, the calmer one enters the exam.",
      },
      {
        german: "Man kann das Problem lösen, indem man klare Prioritäten setzt.",
        english: "One can solve the problem by setting clear priorities.",
      },
      {
        german: "Das Projekt ist zwar teuer, bietet aber langfristig große Vorteile.",
        english: "The project is admittedly expensive, yet offers major long-term benefits.",
      },
    ],
    vocabulary: [
      { german: "indem", english: "by (doing something)" },
      { german: "sofern", english: "provided that" },
      { german: "zumal", english: "especially since" },
      { german: "hingegen", english: "on the other hand / in contrast" },
      { german: "weder ... noch", english: "neither ... nor" },
    ],
    grammarRules: [
      "In 'je ... desto', 'je' behaves like a subordinating conjunction (verb at the END), while 'desto' puts the adjective/adverb next, followed immediately by the CONJUGATED VERB.",
      "With 'weder ... noch', do not add 'nicht' or 'kein' — 'weder...noch' is already negative.",
    ],
    commonMistakes: [
      {
        wrong: "Je mehr ich lerne, desto ich verstehe besser.",
        right: "Je mehr ich lerne, desto besser verstehe ich.",
        why: "'desto' must be immediately followed by the comparative ('besser') and then the verb ('verstehe').",
      },
    ],
    practiceExercises: [
      {
        prompt: "Complete: 'Sie spricht ___ Deutsch ___ auch Französisch.'",
        answer: "sowohl ... als",
        hint: "Pair meaning 'both ... and ...'.",
      },
    ],
    relatedQuizIds: ["quiz-43", "quiz-45"],
  },
  {
    id: "lesson-b2-04",
    number: 22,
    level: "B2",
    topic: "Verb-Preposition Pairs & Advanced Adjective Declension",
    title: "Verb-Preposition Collocations & Zero-Article Adjectives",
    estimatedMinutes: 15,
    intro:
      "Combine advanced verbs with exact prepositions, pronominal adverbs (da-/wo-), and strong adjective endings without articles.",
    explanation: [
      "At B2, precision depends on verb-preposition collocations: 'achten auf + Akk.' (pay attention to), 'beitragen zu + Dat.' (contribute to), 'sich entscheiden für/gegen + Akk.', 'verzichten auf + Akk.' (do without), and 'zweifeln an + Dat.' (doubt).",
      "When an adjective stands BEFORE a noun WITHOUT any article (e.g., plural 'neue Ideen', uncountable 'frisches Wasser', 'mit großem Interesse'), the adjective itself carries the strong ending of the missing definite article ('er, e, es, en, em')!",
      "Remember the one exception for strong endings without an article: Genitive masculine & neuter take '-en' instead of '-es' ('trotz starken Regens').",
    ],
    examples: [
      {
        german: "Jeder Einzelne kann zum Umweltschutz beitragen.",
        english: "Every individual can contribute to environmental protection.",
      },
      {
        german: "Mit großem Engagement erreichte das Team sein Ziel.",
        english: "With great dedication, the team reached its goal.",
        note: "'Engagement' is neuter, Dative without article -> 'großem'.",
      },
    ],
    vocabulary: [
      { german: "beitragen zu (+ Dat.)", english: "to contribute to" },
      { german: "verzichten auf (+ Akk.)", english: "to do without / give up" },
      { german: "zweifeln an (+ Dat.)", english: "to doubt" },
      { german: "achten auf (+ Akk.)", english: "to pay attention to" },
      { german: "Engagement", article: "das", english: "commitment / dedication" },
    ],
    grammarRules: [
      "Strong endings without an article match 'der/die/das/den/dem' (e.g., 'kalter Kaffee' Nom. masc., 'kaltes Wasser' Nom. neut., 'mit kaltem Wasser' Dat. neut.).",
      "Only use 'da(r)- + Prep.' for things/concepts, never people.",
    ],
    commonMistakes: [
      {
        wrong: "Ich verzichte auf der Zucker.",
        right: "Ich verzichte auf den Zucker.",
        why: "'verzichten auf' always governs the Accusative case ('den Zucker').",
      },
    ],
    practiceExercises: [
      {
        prompt: "Fill in without article: 'Er trinkt gern ___ Wasser.' (frisch, Akk. neut.)",
        answer: "frisches",
        hint: "Strong neuter Accusative ending matches 'das' -> '-es'.",
      },
    ],
    relatedQuizIds: ["quiz-36", "quiz-38"],
  },
  {
    id: "lesson-b2-05",
    number: 23,
    level: "B2",
    topic: "Idiomatic Expressions & Register",
    title: "German Idioms, Nomen-Verb-Verbindungen & Register",
    estimatedMinutes: 14,
    intro:
      "Sound natural and nuanced with common German idioms and formal noun-verb collocations (zur Verfügung stehen, in Betracht ziehen).",
    explanation: [
      "Idiomatic expressions (Redewendungen) enrich B2 communication: 'ins kalte Wasser springen' (jump in at the deep end), 'auf dem Laufenden bleiben' (stay up to date), 'etwas auf die lange Bank schieben' (put something off), and 'den Nagel auf den Kopf treffen' (hit the nail on the head).",
      "In formal and business German, Nomen-Verb-Verbindungen (noun-verb collocations) replace simple verbs: 'eine Entscheidung treffen' (= entscheiden), 'Kritik üben an' (= kritisieren), 'zur Verfügung stehen' (= verfügbar sein), and 'Rücksicht nehmen auf' (= berücksichtigen).",
    ],
    examples: [
      {
        german: "Bei Rückfragen stehe ich Ihnen gerne zur Verfügung.",
        english: "If you have further questions, I am gladly at your disposal.",
      },
      {
        german: "Wir sollten dieses Problem nicht auf die lange Bank schieben.",
        english: "We should not put this problem off indefinitely.",
      },
    ],
    vocabulary: [
      { german: "eine Entscheidung treffen", english: "to make a decision" },
      { german: "zur Verfügung stehen", english: "to be available" },
      { german: "in Betracht ziehen", english: "to take into consideration" },
      { german: "Rücksicht nehmen auf", english: "to be considerate of" },
      { german: "auf dem Laufenden sein", english: "to be up to date" },
    ],
    grammarRules: [
      "Notice German says 'eine Entscheidung TREFFEN' (not 'machen') and 'eine Frage STELLEN' (not 'fragen').",
      "In formal writing, avoid slang and favor Nomen-Verb-Verbindungen.",
    ],
    commonMistakes: [
      {
        wrong: "Wir müssen eine Entscheidung machen.",
        right: "Wir müssen eine Entscheidung treffen.",
        why: "The idiomatic German verb paired with 'Entscheidung' is 'treffen'.",
      },
    ],
    practiceExercises: [
      {
        prompt: "Which verb completes '___ nehmen auf' (to show consideration for)?",
        answer: "Rücksicht",
        hint: "Rücksicht nehmen auf.",
      },
    ],
    relatedQuizIds: ["quiz-39", "quiz-44"],
  },
  {
    id: "lesson-b2-06",
    number: 24,
    level: "B2",
    topic: "Argumentative Writing & Complex Reading",
    title: "Argumentative Essays, Abstract Topics & Critical Reading",
    estimatedMinutes: 16,
    intro:
      "Structure persuasive B2 essays (Erörterung), evaluate evidence in complex texts, and apply Konjunktiv I for neutral reporting.",
    explanation: [
      "A clear German argumentative essay (Erörterung) follows four steps: Einleitung (hook & thesis), Hauptteil (pro and contra arguments with evidence), eigene Stellungnahme (balanced personal stance), and Schluss (conclusion/outlook).",
      "In B2 journalism and academic texts, reported speech uses Konjunktiv I (formed from the verb stem + -e: 'er habe', 'sie sei', 'es gebe') to signal that the writer is quoting someone neutrally without taking a side.",
      "Useful argumentative transitions: 'Zunächst ist festzuhalten, dass...', 'Demgegenüber steht das Argument, dass...', 'Zusammenfassend lässt sich sagen, dass...'.",
    ],
    examples: [
      {
        german: "Die Studie betont, der digitale Wandel biete sowohl Chancen als auch Risiken.",
        english: "The study emphasizes that digital transformation offers both opportunities and risks.",
        note: "'biete' = Konjunktiv I of bieten.",
      },
      {
        german: "Zusammenfassend lässt sich sagen, dass lebenslanges Lernen unverzichtbar ist.",
        english: "In summary, it can be said that lifelong learning is indispensable.",
      },
    ],
    vocabulary: [
      { german: "Stellungnahme", article: "die", plural: "Stellungnahmen", english: "statement / position" },
      { german: "unverzichtbar", english: "indispensable" },
      { german: "demgegenüber", english: "in contrast to that" },
      { german: "Schlussfolgerung", article: "die", plural: "Schlussfolgerungen", english: "conclusion" },
      { german: "belegen", english: "to substantiate / prove" },
    ],
    grammarRules: [
      "If Konjunktiv I looks identical to the regular Indicative (e.g., 'sie haben' vs. 'sie haben'), switch to Konjunktiv II ('sie hätten') to keep indirect speech unambiguous!",
      "Always support abstract claims with a concrete example ('Beispielsweise...', 'Ein anschauliches Beispiel dafür ist...').",
    ],
    commonMistakes: [
      {
        wrong: "Zusammenfassend kann man sagen dass viele Vorteile hat.",
        right: "Zusammenfassend lässt sich sagen, dass dies viele Vorteile hat.",
        why: "Always include a comma before 'dass' and ensure the subordinate clause has an explicit subject ('dies'/'es').",
      },
    ],
    practiceExercises: [
      {
        prompt: "What is the 3rd person singular Konjunktiv I of 'sein'?",
        answer: "sei",
        hint: "Der Minister sagte, er ___ optimistisch.",
      },
    ],
    relatedQuizIds: ["quiz-42", "quiz-44", "quiz-45"],
  },
];

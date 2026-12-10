import { VocabularyEntry, VocabularyTopic } from "@/types";
import { VOCABULARY_PART_1 } from "./part1";
import { VOCABULARY_PART_2 } from "./part2";

export const ALL_VOCABULARY: VocabularyEntry[] = [
  ...VOCABULARY_PART_1,
  ...VOCABULARY_PART_2,
];

export const VOCABULARY_TOPICS: VocabularyTopic[] = [
  "Greetings",
  "Family",
  "Food",
  "Animals",
  "Transportation",
  "Work",
  "Education",
  "Shopping",
  "Travel",
  "Weather",
  "Body parts",
  "Home",
  "Emotions",
  "Technology",
  "Everyday life",
];

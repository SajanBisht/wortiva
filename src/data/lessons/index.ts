import { Lesson } from "@/types";
import { LESSONS_A1 } from "./a1";
import { LESSONS_A2 } from "./a2";
import { LESSONS_B1 } from "./b1";
import { LESSONS_B2 } from "./b2";

export const ALL_LESSONS: Lesson[] = [
  ...LESSONS_A1,
  ...LESSONS_A2,
  ...LESSONS_B1,
  ...LESSONS_B2,
];

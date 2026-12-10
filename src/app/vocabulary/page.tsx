"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Layers,
  RotateCw,
  Search,
  Sparkles,
} from "lucide-react";
import { ALL_VOCABULARY, VOCABULARY_TOPICS } from "@/data/vocabulary";
import { CEFRLevel, VocabularyTopic, WordType } from "@/types";
import { useProgress } from "@/hooks/use-progress";
import { LevelBadge } from "@/components/shared/LevelBadge";
import { SpeakButton } from "@/components/shared/SpeakButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

const LEVELS: ("ALL" | CEFRLevel)[] = ["ALL", "A1", "A2", "B1", "B2"];
const WORD_TYPES: ("ALL" | WordType)[] = [
  "ALL",
  "Noun",
  "Verb",
  "Adjective",
  "Adverb",
  "Phrase",
  "Connector",
];

export default function VocabularyPage() {
  const { progress, toggleVocabLearned, toggleVocabBookmark } = useProgress();

  const [levelFilter, setLevelFilter] = useState<"ALL" | CEFRLevel>("ALL");
  const [topicFilter, setTopicFilter] = useState<"ALL" | VocabularyTopic>("ALL");
  const [typeFilter, setTypeFilter] = useState<"ALL" | WordType>("ALL");
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "LEARNED" | "TO_LEARN" | "BOOKMARKED"
  >("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filteredWords = useMemo(() => {
    return ALL_VOCABULARY.filter((entry) => {
      if (levelFilter !== "ALL" && entry.level !== levelFilter) return false;
      if (topicFilter !== "ALL" && entry.topic !== topicFilter) return false;
      if (typeFilter !== "ALL" && entry.wordType !== typeFilter) return false;

      const isLearned = progress.learnedVocabIds.includes(entry.id);
      const isBookmarked = progress.bookmarkedVocabIds.includes(entry.id);
      if (statusFilter === "LEARNED" && !isLearned) return false;
      if (statusFilter === "TO_LEARN" && isLearned) return false;
      if (statusFilter === "BOOKMARKED" && !isBookmarked) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          entry.german.toLowerCase().includes(q) ||
          entry.english.toLowerCase().includes(q) ||
          entry.topic.toLowerCase().includes(q) ||
          entry.exampleGerman.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [
    levelFilter,
    topicFilter,
    typeFilter,
    statusFilter,
    searchQuery,
    progress.learnedVocabIds,
    progress.bookmarkedVocabIds,
  ]);

  const safeIndex =
    filteredWords.length > 0 ? Math.min(cardIndex, filteredWords.length - 1) : 0;
  const activeCard = filteredWords[safeIndex];

  const learnedCount = progress.learnedVocabIds.length;
  const learnedPct = Math.round((learnedCount / ALL_VOCABULARY.length) * 100);

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col gap-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="space-y-1.5">
          <Badge variant="blue">15 Everyday Topics • {ALL_VOCABULARY.length} Words</Badge>
          <h1 className="font-heading text-3xl font-extrabold text-[#172554]">
            German Vocabulary Studio
          </h1>
          <p className="max-w-2xl text-sm text-[#64748B]">
            Explore nouns with gender articles & plurals, practice with flip
            flashcards, bookmark tricky words, and mark vocabulary as learned.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <div className="w-full min-w-[220px] rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#64748B]">Words Learned</span>
              <span className="text-[#172554]">
                {learnedCount}/{ALL_VOCABULARY.length} ({learnedPct}%)
              </span>
            </div>
            <Progress value={learnedPct} className="mt-2" indicatorClassName="bg-emerald-600" />
          </div>
          <Button asChild size="sm">
            <Link href="/quizzes?category=Vocabulary">
              <Sparkles className="h-3.5 w-3.5" />
              Practice Vocabulary Quiz
            </Link>
          </Button>
        </div>
      </div>

      {/* Filters Bar */}
      <Card>
        <CardContent className="space-y-4 pt-6">
          <div className="grid gap-3 md:grid-cols-4">
            <div className="relative md:col-span-2">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCardIndex(0);
                  setFlipped(false);
                }}
                placeholder="Search German word, English meaning, or example..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#FFFDF7] pl-9 pr-3 text-sm text-[#172554] placeholder:text-slate-400 focus:border-[#172554] focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter by topic"
              value={topicFilter}
              onChange={(e) => {
                setTopicFilter(e.target.value as "ALL" | VocabularyTopic);
                setCardIndex(0);
                setFlipped(false);
              }}
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-[#172554] focus:border-[#172554] focus:outline-none"
            >
              <option value="ALL">All 15 Topics</option>
              {VOCABULARY_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by word type"
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value as "ALL" | WordType);
                setCardIndex(0);
                setFlipped(false);
              }}
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-[#172554] focus:border-[#172554] focus:outline-none"
            >
              {WORD_TYPES.map((wt) => (
                <option key={wt} value={wt}>
                  {wt === "ALL" ? "All Word Types" : wt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setLevelFilter(lvl);
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    levelFilter === lvl
                      ? "border-[#DC3545] bg-[#DC3545] text-white"
                      : "border-slate-200 bg-white text-[#172554] hover:bg-slate-50"
                  }`}
                >
                  {lvl === "ALL" ? "All Levels" : lvl}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "ALL", label: "All" },
                  { id: "TO_LEARN", label: "To Learn" },
                  { id: "LEARNED", label: "Learned" },
                  { id: "BOOKMARKED", label: "Bookmarked" },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st.id);
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    statusFilter === st.id
                      ? "border-[#172554] bg-[#172554] text-white"
                      : "border-slate-200 bg-white text-[#64748B] hover:text-[#172554]"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs: List vs Flashcards */}
      <Tabs defaultValue="browse" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList>
            <TabsTrigger value="browse">Word Cards ({filteredWords.length})</TabsTrigger>
            <TabsTrigger value="flashcards" className="gap-1.5">
              <Layers className="h-3.5 w-3.5" />
              Flashcard Deck
            </TabsTrigger>
          </TabsList>

          {(levelFilter !== "ALL" ||
            topicFilter !== "ALL" ||
            typeFilter !== "ALL" ||
            statusFilter !== "ALL" ||
            searchQuery) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setLevelFilter("ALL");
                setTopicFilter("ALL");
                setTypeFilter("ALL");
                setStatusFilter("ALL");
                setSearchQuery("");
                setCardIndex(0);
              }}
            >
              Clear All Filters
            </Button>
          )}
        </div>

        {/* Browse Grid */}
        <TabsContent value="browse">
          {filteredWords.length === 0 ? (
            <Card className="p-10 text-center">
              <p className="font-heading text-lg font-bold text-[#172554]">
                No matching vocabulary entries
              </p>
              <p className="mt-1 text-sm text-[#64748B]">
                Adjust your level, topic, or search term to explore more words.
              </p>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredWords.map((entry) => {
                const isLearned = progress.learnedVocabIds.includes(entry.id);
                const isBookmarked = progress.bookmarkedVocabIds.includes(entry.id);
                const spokenText =
                  entry.article && !entry.article.includes("pl.")
                    ? `${entry.article} ${entry.german}`
                    : entry.german;

                return (
                  <Card
                    key={entry.id}
                    className={`flex flex-col justify-between transition-all ${
                      isLearned
                        ? "border-emerald-200 bg-emerald-50/25"
                        : "hover:shadow-md"
                    }`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <LevelBadge level={entry.level} />
                          <Badge variant="outline">{entry.topic}</Badge>
                        </div>
                        <div className="flex items-center gap-1">
                          <SpeakButton text={spokenText} />
                          <button
                            type="button"
                            onClick={() => toggleVocabBookmark(entry.id)}
                            aria-label="Bookmark word"
                            className="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100 cursor-pointer"
                          >
                            <Bookmark
                              className={`h-4 w-4 ${
                                isBookmarked
                                  ? "fill-[#DC3545] text-[#DC3545]"
                                  : ""
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      <div className="pt-2">
                        <CardTitle className="text-xl">
                          {entry.article && (
                            <span className="mr-1.5 text-sm font-bold text-[#DC3545]">
                              {entry.article}
                            </span>
                          )}
                          {entry.german}
                        </CardTitle>
                        <p className="mt-0.5 text-sm font-semibold text-[#172554]/80">
                          {entry.english}
                        </p>
                        <p className="mt-0.5 text-xs text-[#64748B]">
                          {entry.wordType}
                          {entry.plural ? ` • Plural: die ${entry.plural}` : ""}
                        </p>
                      </div>
                    </CardHeader>

                    <CardContent className="flex flex-1 flex-col justify-between space-y-3">
                      <div className="rounded-xl border border-slate-200/80 bg-[#FFFDF7] p-3 text-xs">
                        <p className="font-semibold text-[#172554]">
                          {entry.exampleGerman}
                        </p>
                        <p className="mt-0.5 text-[#64748B]">
                          {entry.exampleEnglish}
                        </p>
                      </div>

                      <Button
                        type="button"
                        size="sm"
                        variant={isLearned ? "success" : "outline"}
                        onClick={() =>
                          toggleVocabLearned(entry.id, entry.german)
                        }
                        className="w-full"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {isLearned ? "Learned ✓" : "Mark as Learned"}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* Flashcards Deck */}
        <TabsContent value="flashcards">
          {!activeCard ? (
            <Card className="p-10 text-center">
              <p className="font-heading text-lg font-bold text-[#172554]">
                No cards in current filter
              </p>
            </Card>
          ) : (
            <div className="mx-auto max-w-xl space-y-5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
                <span>
                  Card {safeIndex + 1} of {filteredWords.length}
                </span>
                <span>Click card to flip</span>
              </div>

              <motion.div
                key={`${activeCard.id}-${flipped ? "back" : "front"}`}
                initial={{ opacity: 0.75, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.18 }}
                onClick={() => setFlipped((f) => !f)}
                className="flex min-h-[270px] cursor-pointer flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <LevelBadge level={activeCard.level} />
                    <Badge variant="outline">{activeCard.topic}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <SpeakButton
                      text={
                        activeCard.article &&
                        !activeCard.article.includes("pl.")
                          ? `${activeCard.article} ${activeCard.german}`
                          : activeCard.german
                      }
                      label="Audio"
                    />
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                      <RotateCw className="h-3.5 w-3.5" />
                      Flip
                    </span>
                  </div>
                </div>

                {!flipped ? (
                  <div className="my-auto py-6 text-center">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      German ({activeCard.wordType})
                    </p>
                    <p className="mt-2 font-heading text-3xl font-extrabold text-[#172554] sm:text-4xl">
                      {activeCard.article && (
                        <span className="mr-2 text-2xl text-[#DC3545]">
                          {activeCard.article}
                        </span>
                      )}
                      {activeCard.german}
                    </p>
                    {activeCard.plural && (
                      <p className="mt-2 text-xs font-medium text-[#64748B]">
                        Plural: die {activeCard.plural}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="my-auto space-y-4 py-4 text-center">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        English Meaning
                      </p>
                      <p className="mt-1 font-heading text-2xl font-extrabold text-[#172554]">
                        {activeCard.english}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4 text-sm">
                      <p className="font-bold text-[#172554]">
                        {activeCard.exampleGerman}
                      </p>
                      <p className="mt-1 text-xs text-[#64748B]">
                        {activeCard.exampleEnglish}
                      </p>
                    </div>
                  </div>
                )}

                <div
                  className="flex items-center justify-center gap-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button
                    type="button"
                    size="sm"
                    variant={
                      progress.learnedVocabIds.includes(activeCard.id)
                        ? "success"
                        : "outline"
                    }
                    onClick={() =>
                      toggleVocabLearned(activeCard.id, activeCard.german)
                    }
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {progress.learnedVocabIds.includes(activeCard.id)
                      ? "Learned"
                      : "Mark Learned"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => toggleVocabBookmark(activeCard.id)}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${
                        progress.bookmarkedVocabIds.includes(activeCard.id)
                          ? "fill-[#DC3545] text-[#DC3545]"
                          : ""
                      }`}
                    />
                    Bookmark
                  </Button>
                </div>
              </motion.div>

              <div className="flex items-center justify-between">
                <Button
                  type="button"
                  variant="outline"
                  disabled={safeIndex === 0}
                  onClick={() => {
                    setCardIndex((i) => Math.max(0, i - 1));
                    setFlipped(false);
                  }}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="navy"
                  disabled={safeIndex >= filteredWords.length - 1}
                  onClick={() => {
                    setCardIndex((i) =>
                      Math.min(filteredWords.length - 1, i + 1)
                    );
                    setFlipped(false);
                  }}
                >
                  Next Card
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

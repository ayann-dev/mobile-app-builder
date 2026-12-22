import { router, useLocalSearchParams } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { DownloadRow } from "@/components/app/DownloadRow";
import { QuestionCard } from "@/components/app/QuestionCard";
import { Rich } from "@/components/app/Rich";
import { Surface } from "@/components/app/Surface";
import { SegmentedControl } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { chapterById, chapterFiles, chapterQuestions, chapterTopics, subjectById, type Topic } from "@/lib/content";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { useStore } from "@/lib/store";
import { type Question, type YearStat, yearStats } from "@/lib/study";
import { symbolProps } from "@/lib/symbols";
import { space, useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Tab = "topics" | "files" | "pyqs";

function TopicCard({ topic, n }: { topic: Topic; n: number }) {
  const c = useThemeColors();
  const { topicsDone, toggleTopic } = useStore();
  const done = topicsDone.includes(topic.id);
  return (
    <Surface className="overflow-hidden">
      <View accessible accessibilityLabel={`AI animated video explainer, ${topic.minutes} minutes, coming soon`} className="aspect-video items-center justify-center gap-stack bg-secondary">
        <View className="h-[56px] w-[56px] items-center justify-center rounded-full bg-card">
          <SymbolView {...symbolProps("play.fill")} size={24} tintColor={c.mutedForeground} />
        </View>
        <Text className="text-[13px] text-muted-foreground">AI Animated Video Explainer · {topic.minutes} min · coming soon</Text>
      </View>
      <View className="gap-item p-inset">
        <Text className="text-[13px] font-semibold text-muted-foreground">Topic {n}</Text>
        <Text className="text-[22px] font-semibold leading-[28px] text-foreground">{topic.title}</Text>
        {topic.points.map((point, i) => (
          <Rich key={i}>{point}</Rich>
        ))}
        <View className="rounded-control bg-secondary p-item">
          <Text className="text-[13px] font-semibold text-muted-foreground">In real life</Text>
          <Text className="mt-inline text-[15px] leading-[22px] text-foreground">{topic.analogy}</Text>
        </View>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: done }}
          onPress={() => {
            tick();
            toggleTopic(topic.id);
          }}
          className={cn("min-h-[44px] flex-row items-center justify-center gap-stack rounded-control px-4 active:opacity-80", done ? "bg-sage-soft" : "bg-primary")}
        >
          {done ? <SymbolView {...symbolProps("checkmark.circle.fill")} size={18} tintColor={c.sage} /> : undefined}
          <Text className={cn("font-semibold", done ? "text-sage" : "text-primary-foreground")}>{done ? "Understood" : "Mark as understood"}</Text>
        </Pressable>
      </View>
    </Surface>
  );
}

function TrendBar({ stats, open, onPick }: { stats: YearStat[]; open: number | null; onPick: (year: number) => void }) {
  const max = Math.max(1, ...stats.map((s) => s.count));
  return (
    <Surface className="p-inset">
      <Text className="text-[17px] font-semibold text-foreground">10-Year CBSE Board Trend</Text>
      <Text className="text-[13px] text-muted-foreground">Questions asked from this chapter each year</Text>
      <View className="mt-inset flex-row">
        {stats.map((s) => {
          const selected = s.year === open;
          return (
            <Pressable
              key={s.year}
              accessibilityRole="button"
              accessibilityLabel={s.cancelled ? `${s.year}, exam cancelled` : `${s.year}, ${s.count} questions, ${s.marks} marks`}
              accessibilityState={{ selected }}
              onPress={() => onPick(s.year)}
              className="min-h-[44px] flex-1 items-center active:opacity-70"
            >
              <Text className={cn("text-[13px] font-semibold", selected ? "text-foreground" : "text-muted-foreground")} style={{ fontVariant: ["tabular-nums"] }}>
                {s.cancelled ? "–" : s.count}
              </Text>
              <View className="mt-inline h-[72px] w-full justify-end px-[3px]">
                <View
                  className={cn("w-full rounded-md", selected ? "bg-primary" : "bg-primary/25")}
                  style={{ height: s.count === 0 ? 3 : Math.round((s.count / max) * 72) }}
                />
              </View>
              <Text className={cn("mt-inline text-[13px]", selected ? "font-semibold text-foreground" : "text-muted-foreground")} style={{ fontVariant: ["tabular-nums"] }}>
                ’{String(s.year).slice(2)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </Surface>
  );
}

function YearGroup({ stat, questions, open, onToggle }: { stat: YearStat; questions: Question[]; open: boolean; onToggle: () => void }) {
  const c = useThemeColors();
  const empty = stat.count === 0;
  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open, disabled: empty }}
        disabled={empty}
        onPress={onToggle}
        className="min-h-[64px] flex-row items-center gap-item active:opacity-60"
      >
        <View className="flex-1">
          <Text className={cn("text-[17px] font-semibold", empty ? "text-muted-foreground" : "text-foreground")}>{stat.year} Board Exam</Text>
          <Text className="text-[13px] text-muted-foreground">
            {stat.cancelled
              ? "Exam cancelled, no paper"
              : empty
                ? "No questions from this chapter"
                : `${stat.count} ${stat.count === 1 ? "Question" : "Questions"} Asked • ${stat.marks} Marks Total`}
          </Text>
        </View>
        {empty ? undefined : <SymbolView {...symbolProps(open ? "chevron.up" : "chevron.down")} size={16} tintColor={c.mutedForeground} />}
      </Pressable>
      {open
        ? questions.map((q, i) => (
            <View key={q.id} className="border-t-hairline border-border">
              <QuestionCard question={q} n={i + 1} />
            </View>
          ))
        : undefined}
    </View>
  );
}

export default function ChapterScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { openChapter, completeTask } = useStore();
  const chapter = chapterById(id);
  const [tab, setTab] = useState<Tab>("topics");
  const [openYear, setOpenYear] = useState<number | null>(2026);

  useEffect(() => {
    if (chapter) openChapter(chapter.id);
  }, [chapter, openChapter]);

  if (!chapter) {
    return (
      <View className="flex-1 items-center justify-center gap-item bg-background p-margin">
        <Text className="text-center text-muted-foreground">This chapter could not be found.</Text>
        <Button onPress={() => router.back()}>Back to Learn</Button>
      </View>
    );
  }

  const topics = chapterTopics(chapter.id);
  const questions = chapterQuestions(chapter.id);
  const stats = yearStats(questions);
  const pickYear = (year: number) => {
    tick();
    setOpenYear((now) => (now === year ? null : year));
    // Opening the two latest years is today's PYQ task.
    if (year >= 2025) completeTask("pyq");
  };
  const notReady = (what: string) => (
    <View className="gap-item">
      <Text className="text-[15px] leading-[22px] text-muted-foreground">
        {what} for this chapter are not added yet. Two chapters are fully ready: How Do Organisms Reproduce? and Quadratic Equations.
      </Text>
      <Button variant="tinted" onPress={() => router.replace({ pathname: "/chapter/[id]", params: { id: chapter.subject === "maths" ? "maths-4" : "science-7" } })}>
        Open a ready chapter
      </Button>
    </View>
  );

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { paddingHorizontal: space.margin, paddingTop: space.stack, paddingBottom: insets.bottom + space.pause }]}
    >
      <Text className="text-[13px] font-medium text-muted-foreground">
        {subjectById(chapter.subject).name} · Chapter {chapter.n}
      </Text>
      <Text accessibilityRole="header" className="mt-inline text-[28px] font-bold leading-[34px] tracking-tight text-foreground">
        {chapter.title}
      </Text>
      <View className="mt-inset">
        <SegmentedControl<Tab>
          options={[
            { label: "Explanations", value: "topics" },
            { label: "PDFs & Notes", value: "files" },
            { label: "PYQs", value: "pyqs" },
          ]}
          value={tab}
          onChange={setTab}
        />
      </View>

      <View className="mt-group gap-inset">
        {tab === "topics" ? (
          topics.length ? (
            topics.map((topic, i) => <TopicCard key={topic.id} topic={topic} n={i + 1} />)
          ) : (
            notReady("Topic explanations")
          )
        ) : undefined}

        {tab === "files" ? (
          <Surface className="overflow-hidden">
            {chapterFiles(chapter.id).map((file, i) => (
              <View key={file.id}>
                {i > 0 ? <View className="ml-[50px] h-hairline bg-border" /> : undefined}
                <DownloadRow id={file.id} title={file.title} detail={file.detail} />
              </View>
            ))}
          </Surface>
        ) : undefined}

        {tab === "pyqs" ? (
          questions.length ? (
            <>
              <TrendBar stats={stats} open={openYear} onPick={pickYear} />
              <View>
                {stats.map((stat, i) => (
                  <View key={stat.year} className={cn(i > 0 && "border-t-hairline border-border")}>
                    <YearGroup stat={stat} questions={questions.filter((q) => q.year === stat.year)} open={openYear === stat.year} onToggle={() => pickYear(stat.year)} />
                  </View>
                ))}
              </View>
              <Surface className="overflow-hidden">
                <DownloadRow id={`${chapter.id}-pyq`} title="Download Chapter 10-Year PYQ PDF" detail="2017 to 2026, with marking scheme" />
              </Surface>
            </>
          ) : (
            notReady("Year-by-year PYQs")
          )
        ) : undefined}
      </View>
    </ScrollView>
  );
}

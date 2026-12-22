import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, ScrollView, View } from "react-native";

import { Ring } from "@/components/app/Ring";
import { Surface } from "@/components/app/Surface";
import { TabHeader } from "@/components/app/TabHeader";
import { useNow } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { chapterById, chapterTopics, subjectById } from "@/lib/content";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { useTabInsets } from "@/lib/screen";
import { type TaskId, useStore } from "@/lib/store";
import { daysLeft, sessionProgress } from "@/lib/study";
import { symbolProps } from "@/lib/symbols";
import { useDepth, useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

const TASKS: { id: TaskId; title: string }[] = [
  { id: "explainer", title: "Watch 1 AI Topic Explainer" },
  { id: "pyq", title: "Solve 2026 & 2025 PYQs" },
  { id: "paper", title: "Attempt 1 Sample Paper" },
];

function greeting(hour: number) {
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

export default function TodayScreen() {
  const c = useThemeColors();
  const pad = useTabInsets();
  const depth = useDepth();
  const toast = useToast();
  const now = useNow("minute");
  const store = useStore();
  const exam = new Date(store.examDate);
  const days = daysLeft(now, exam);
  const chapter = chapterById(store.lastChapter) ?? chapterById("science-7")!;
  const topics = chapterTopics(chapter.id);
  const done = topics.filter((t) => store.topicsDone.includes(t.id)).length;
  const next = topics.find((t) => !store.topicsDone.includes(t.id));
  const ticked = store.tasksToday.length;

  const startFresh = () => {
    const before = store.startFresh();
    toast.show({ message: "Progress cleared", action: { label: "Undo", onPress: () => store.restore(before) } });
  };

  return (
    <ScrollView className="flex-1 bg-background" contentInsetAdjustmentBehavior="automatic" contentContainerStyle={[readable, pad]}>
      <TabHeader title={greeting(now.getHours())} caption={now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })} />

      <View className="mt-group flex-row items-center gap-margin px-margin">
        <Ring progress={sessionProgress(now, exam)} size={148} stroke={10} accessibilityLabel={`${days} days to your Class 10 board exam`}>
          <Text className="text-[44px] font-bold leading-[52px] tracking-tight text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
            {days}
          </Text>
          <Text className="text-[13px] font-medium text-muted-foreground">{days === 1 ? "day left" : "days left"}</Text>
        </Ring>
        <View className="flex-1 gap-inline">
          <Text className="text-[22px] font-semibold leading-[28px] text-foreground">Class 10 Board Exam</Text>
          <Text className="text-[15px] text-muted-foreground">
            Starts {exam.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
          </Text>
        </View>
      </View>

      <View className="mt-group px-margin">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Continue studying ${chapter.title}`}
          onPress={() => router.push({ pathname: "/chapter/[id]", params: { id: chapter.id } })}
          className="rounded-card bg-primary p-margin active:opacity-90"
          style={depth}
        >
          <Text className="text-[13px] font-semibold text-primary-foreground/70">Continue Studying</Text>
          <Text className="mt-inline text-[22px] font-semibold leading-[28px] text-primary-foreground">{chapter.title}</Text>
          <Text className="mt-inline text-[15px] text-primary-foreground/70">
            {subjectById(chapter.subject).name} · Chapter {chapter.n}
          </Text>
          <View className="mt-inset h-[6px] overflow-hidden rounded-full bg-primary-foreground/20">
            <View className="h-[6px] rounded-full bg-primary-foreground" style={{ width: `${topics.length ? Math.max(4, (done / topics.length) * 100) : 4}%` }} />
          </View>
          <View className="mt-item flex-row items-center gap-item">
            <Text className="flex-1 text-[15px] text-primary-foreground" numberOfLines={2}>
              {topics.length === 0 ? "Open chapter" : next ? `Next: ${next.title}` : "All topics understood"}
            </Text>
            {topics.length ? (
              <Text className="text-[15px] font-semibold text-primary-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                {done} of {topics.length}
              </Text>
            ) : undefined}
          </View>
        </Pressable>
      </View>

      <View className="mt-group px-margin">
        <View className="flex-row items-baseline">
          <Text accessibilityRole="header" className="flex-1 text-[22px] font-semibold leading-[28px] text-foreground">
            Daily High-Marks Checklist
          </Text>
          <Text className={cn("text-[15px] font-semibold", ticked === TASKS.length ? "text-sage" : "text-muted-foreground")} style={{ fontVariant: ["tabular-nums"] }}>
            {ticked} of {TASKS.length}
          </Text>
        </View>
        <Surface className="mt-item overflow-hidden">
          {TASKS.map((task, i) => {
            const checked = store.tasksToday.includes(task.id);
            return (
              <Pressable
                key={task.id}
                accessibilityRole="checkbox"
                accessibilityState={{ checked }}
                onPress={() => {
                  tick();
                  store.toggleTask(task.id);
                }}
                className="min-h-[56px] flex-row items-center gap-item pl-inset active:bg-secondary"
              >
                <SymbolView {...symbolProps(checked ? "checkmark.circle.fill" : "circle")} size={26} tintColor={checked ? c.sage : c.border} />
                <View className={cn("min-h-[56px] flex-1 justify-center pr-inset", i > 0 && "border-t-hairline border-border")}>
                  <Text
                    className={cn("text-[17px]", checked ? "text-muted-foreground" : "text-foreground")}
                    style={{ textDecorationLine: checked ? "line-through" : "none" }}
                  >
                    {task.title}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </Surface>
      </View>

      {store.example ? (
        <View className="mt-group flex-row items-center gap-item px-margin">
          <Text className="flex-1 text-[13px] text-muted-foreground">Example progress</Text>
          <Button variant="ghost" onPress={startFresh}>
            Start fresh
          </Button>
        </View>
      ) : undefined}
    </ScrollView>
  );
}

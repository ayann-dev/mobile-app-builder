import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { QuestionCard } from "@/components/app/QuestionCard";
import { Ring } from "@/components/app/Ring";
import { Surface } from "@/components/app/Surface";
import { Countdown } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { PAPER_SUBJECTS, paperById, paperQuestions } from "@/lib/content";
import { success, tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { useStore } from "@/lib/store";
import { marksValue, PAPER_HOURS, type Question, scorePaper } from "@/lib/study";
import { space, useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Stage = "ready" | "running" | "marking" | "result";
interface Attempt {
  stage: Stage;
  endsAt: number;
  awarded: Record<string, number>;
}

// Kept while the app is open, so leaving a paper midway and coming back resumes it with the clock still running.
const attempts = new Map<string, Attempt>();

function MarksPicker({ question, value, onChange }: { question: Question; value: number | undefined; onChange: (v: number) => void }) {
  const max = marksValue(question.marks);
  return (
    <View className="mt-item pl-[40px]">
      <Text className="text-[13px] text-muted-foreground">Marks you would get</Text>
      <View className="mt-stack flex-row flex-wrap gap-stack">
        {Array.from({ length: max + 1 }, (_, m) => {
          const selected = value === m;
          return (
            <Pressable
              key={m}
              accessibilityRole="button"
              accessibilityLabel={`${m} marks`}
              accessibilityState={{ selected }}
              onPress={() => {
                tick();
                onChange(m);
              }}
              className={cn("min-h-[44px] min-w-[44px] items-center justify-center rounded-control active:opacity-80", selected ? "bg-primary" : "bg-secondary")}
            >
              <Text className={cn("text-[17px] font-semibold", selected ? "text-primary-foreground" : "text-foreground")}>{m}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function PaperScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const c = useThemeColors();
  const { completeTask } = useStore();
  const paper = paperById(id);
  const [attempt, setAttemptState] = useState<Attempt>(() => attempts.get(id) ?? { stage: "ready", endsAt: 0, awarded: {} });
  const setAttempt = (next: Attempt) => {
    attempts.set(id, next);
    setAttemptState(next);
  };

  const questions = paper ? paperQuestions(paper) : [];
  if (!paper || questions.length === 0) {
    return (
      <View className="flex-1 items-center justify-center gap-item bg-background p-margin">
        <Text className="text-center text-muted-foreground">This paper has no questions for timed mode yet.</Text>
        <Button onPress={() => router.back()}>Back to Sample Papers</Button>
      </View>
    );
  }

  const subject = PAPER_SUBJECTS.find((s) => s.id === paper.subject)!;
  const { scored, total, percent } = scorePaper(questions, attempt.awarded);
  const marked = questions.filter((q) => attempt.awarded[q.id] !== undefined).length;
  // A running paper whose clock ran out while the student was away goes straight to marking.
  const stage: Stage = attempt.stage === "running" && attempt.endsAt <= Date.now() ? "marking" : attempt.stage;
  const submit = () => setAttempt({ ...attempt, stage: "marking" });

  const heading = (
    <View>
      <Text className="text-[13px] font-medium text-muted-foreground">
        {subject.name} · Sample Paper {paper.title}
      </Text>
      <Text accessibilityRole="header" className="mt-inline text-[28px] font-bold leading-[34px] tracking-tight text-foreground">
        {stage === "ready" ? "Ready when you are" : stage === "running" ? "Paper in progress" : stage === "marking" ? "Check your answers" : "Paper complete"}
      </Text>
    </View>
  );
  const content = [readable, { paddingHorizontal: space.margin, paddingTop: space.stack, paddingBottom: insets.bottom + space.pause }];

  if (stage === "ready") {
    return (
      <ScrollView className="flex-1 bg-background" contentInsetAdjustmentBehavior="automatic" contentContainerStyle={content}>
        {heading}
        <Surface className="mt-group">
          {[
            ["Time allowed", `${PAPER_HOURS} hours`],
            ["Questions", String(questions.length)],
            ["Maximum marks", String(total)],
          ].map(([label, value], i) => (
            <View key={label} className={cn("mx-inset min-h-[52px] flex-row items-center", i > 0 && "border-t-hairline border-border")}>
              <Text className="flex-1 text-[17px] text-foreground">{label}</Text>
              <Text className="text-[17px] font-semibold text-foreground">{value}</Text>
            </View>
          ))}
        </Surface>
        <Text className="mt-item text-[15px] leading-[22px] text-muted-foreground">
          Write your answers on paper. When you submit, the CBSE marking scheme opens for each question so you can mark yourself.
        </Text>
        <Button
          className="mt-group"
          onPress={() => {
            tick();
            setAttempt({ stage: "running", endsAt: Date.now() + PAPER_HOURS * 3600000, awarded: {} });
          }}
        >
          Start Timer
        </Button>
      </ScrollView>
    );
  }

  if (stage === "result") {
    return (
      <ScrollView className="flex-1 bg-background" contentInsetAdjustmentBehavior="automatic" contentContainerStyle={content}>
        {heading}
        <View className="mt-group items-center">
          <Ring progress={total ? scored / total : 0} size={196} stroke={10} color={c.sage} accessibilityLabel={`${scored} out of ${total} marks`}>
            <View className="flex-row items-baseline">
              <Text className="text-[56px] font-bold leading-[66px] tracking-tight text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                {scored}
              </Text>
              <Text className="text-[22px] font-semibold text-muted-foreground"> / {total}</Text>
            </View>
            <Text className="text-[15px] text-muted-foreground">{percent}%</Text>
          </Ring>
        </View>
        <Text className="mt-group text-center text-[15px] leading-[22px] text-muted-foreground">
          Questions you bookmarked are waiting in your Mistake Vault. Today's sample paper task is ticked.
        </Text>
        <Button className="mt-group" onPress={() => router.back()}>
          Done
        </Button>
        <Button
          variant="ghost"
          className="mt-stack"
          onPress={() => setAttempt({ stage: "ready", endsAt: 0, awarded: {} })}
        >
          Attempt again
        </Button>
      </ScrollView>
    );
  }

  const running = stage === "running";
  return (
    <ScrollView className="flex-1 bg-background" contentInsetAdjustmentBehavior="automatic" contentContainerStyle={content}>
      {heading}
      <Surface className="mt-inset flex-row items-center gap-item p-inset">
        {running ? (
          <>
            <View className="flex-1">
              <Text className="text-[13px] text-muted-foreground">Time left</Text>
              <Countdown to={new Date(attempt.endsAt)} size={28} weight="semibold" onEnd={submit} />
            </View>
            <Button onPress={submit}>Submit Paper</Button>
          </>
        ) : (
          <>
            <View className="flex-1">
              <Text className="text-[13px] text-muted-foreground">
                Marked {marked} of {questions.length}
              </Text>
              <Text className="text-[28px] font-semibold leading-[34px] text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                {scored} / {total}
              </Text>
            </View>
            <Button
              onPress={() => {
                success();
                completeTask("paper");
                setAttempt({ ...attempt, stage: "result" });
              }}
            >
              See Result
            </Button>
          </>
        )}
      </Surface>
      <View className="mt-inset">
        {questions.map((q, i) => (
          <View key={q.id} className={cn(i > 0 && "border-t-hairline border-border")}>
            <QuestionCard question={q} n={i + 1} hideAnswer={running} answerOpen={!running}>
              {running ? undefined : (
                <MarksPicker question={q} value={attempt.awarded[q.id]} onChange={(v) => setAttempt({ ...attempt, awarded: { ...attempt.awarded, [q.id]: v } })} />
              )}
            </QuestionCard>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

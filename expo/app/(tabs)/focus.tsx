import { useEffect } from "react";
import { FlatList, View } from "react-native";

import { QuestionCard } from "@/components/app/QuestionCard";
import { Ring } from "@/components/app/Ring";
import { TabHeader } from "@/components/app/TabHeader";
import { SegmentedControl, useNow } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { questionById, subjectById } from "@/lib/content";
import { success, tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { useTabInsets } from "@/lib/screen";
import { timerLength, type TimerMode, useStore } from "@/lib/store";
import { BREAK_MINUTES, FOCUS_MINUTES } from "@/lib/study";
import { useThemeColors } from "@/lib/theme";

function clock(ms: number) {
  const s = Math.ceil(Math.max(0, ms) / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function Timer() {
  const c = useThemeColors();
  const toast = useToast();
  const now = useNow("second");
  const { timer, startTimer, pauseTimer, resetTimer, finishTimer, sessionsToday } = useStore();
  const left = timer.running ? Math.max(0, timer.endsAt - now.getTime()) : timer.remaining;
  const total = timerLength(timer.mode);
  const untouched = !timer.running && timer.remaining === total;

  useEffect(() => {
    if (!timer.running || timer.endsAt > now.getTime()) return;
    const ended = finishTimer();
    success();
    toast.show({ message: ended === "focus" ? `Focus session done. Take ${BREAK_MINUTES} minutes.` : "Break over. Ready for the next one." });
  }, [timer.running, timer.endsAt, now, finishTimer, toast]);

  return (
    <View className="items-center px-margin">
      <View className="w-full">
        <SegmentedControl<TimerMode>
          options={[
            { label: `Focus ${FOCUS_MINUTES}m`, value: "focus" },
            { label: `Break ${BREAK_MINUTES}m`, value: "break" },
          ]}
          value={timer.mode}
          onChange={(mode) => resetTimer(mode)}
        />
      </View>
      <View className="mt-group">
        <Ring
          progress={left / total}
          size={236}
          stroke={10}
          color={timer.mode === "focus" ? c.primary : c.sage}
          accessibilityLabel={`${clock(left)} left of ${timer.mode}`}
        >
          <Text className="text-[64px] font-semibold leading-[76px] tracking-tight text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
            {clock(left)}
          </Text>
          <Text className="text-[15px] text-muted-foreground">{timer.mode === "focus" ? "Focus" : "Break"}</Text>
        </Ring>
      </View>
      <View className="mt-group w-full flex-row gap-item">
        {untouched ? undefined : (
          <Button variant="tinted" className="flex-1" onPress={() => resetTimer()}>
            Reset
          </Button>
        )}
        <Button
          className="flex-1"
          onPress={() => {
            tick();
            if (timer.running) pauseTimer();
            else startTimer();
          }}
        >
          {timer.running ? "Pause" : untouched ? "Start" : "Resume"}
        </Button>
      </View>
      <Text className="mt-item text-[13px] text-muted-foreground">
        {sessionsToday === 0 ? "No focus sessions yet today" : `${sessionsToday} focus ${sessionsToday === 1 ? "session" : "sessions"} today`}
      </Text>
    </View>
  );
}

export default function FocusScreen() {
  const pad = useTabInsets();
  const { vault } = useStore();
  const saved = vault.map(questionById).filter((v) => v !== undefined);
  return (
    <FlatList
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, pad]}
      data={saved}
      keyExtractor={(v) => v.question.id}
      renderItem={({ item, index }) => (
        <View className="px-margin">
          <QuestionCard
            question={item.question}
            n={index + 1}
            source={`${subjectById(item.chapter.subject).name} · ${item.chapter.title} · ${item.question.year}`}
          />
        </View>
      )}
      ItemSeparatorComponent={() => <View className="mx-margin h-hairline bg-border" />}
      ListHeaderComponent={
        <View>
          <TabHeader title="Focus" caption="Calm study timer" />
          <View className="mt-group">
            <Timer />
          </View>
          <View className="mt-pause flex-row items-baseline px-margin">
            <Text accessibilityRole="header" className="flex-1 text-[22px] font-semibold leading-[28px] text-foreground">
              Mistake Vault
            </Text>
            {saved.length ? <Text className="text-[15px] text-muted-foreground">{saved.length} saved</Text> : undefined}
          </View>
        </View>
      }
      ListEmptyComponent={
        <Text className="mt-item px-margin text-[15px] leading-[22px] text-muted-foreground">
          Questions you bookmark or mark as tricky in PYQs and sample papers wait here for quick revision.
        </Text>
      }
    />
  );
}

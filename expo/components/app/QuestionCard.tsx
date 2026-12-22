import { SymbolView } from "expo-symbols";
import { type ReactNode, useState } from "react";
import { Pressable, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { tick } from "@/lib/haptics";
import { useStore } from "@/lib/store";
import { marksLabel, type Question } from "@/lib/study";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

import { Rich } from "./Rich";

interface QuestionCardProps {
  question: Question;
  /** Its number on the paper. */
  n: number;
  /** Where it came from, shown above the question in the vault. */
  source?: string;
  /** Hide the answer toggle while a timed paper is running. */
  hideAnswer?: boolean;
  /** Keep the answer open, for self-evaluation. */
  answerOpen?: boolean;
  children?: ReactNode;
}

/** A question set as it is on a board paper: number in the left margin, marks in the right. */
export function QuestionCard({ question, n, source, hideAnswer, answerOpen, children }: QuestionCardProps) {
  const c = useThemeColors();
  const toast = useToast();
  const { vault, toggleVault } = useStore();
  const [open, setOpen] = useState(false);
  const saved = vault.includes(question.id);
  const shown = answerOpen || open;

  const bookmark = () => {
    tick();
    const now = toggleVault(question.id);
    toast.show({
      message: now ? "Saved to Mistake Vault" : "Removed from Mistake Vault",
      action: { label: "Undo", onPress: () => toggleVault(question.id) },
    });
  };

  return (
    <View className="py-inset">
      {source ? <Text className="mb-inline pl-[40px] text-[13px] text-muted-foreground">{source}</Text> : undefined}
      <View className="flex-row gap-item">
        <Text className="w-[28px] text-[15px] font-semibold text-muted-foreground" style={{ fontVariant: ["tabular-nums"] }}>
          {n}.
        </Text>
        <Text className="flex-1 text-[17px] leading-[25px] text-foreground">{question.text}</Text>
        <View className="self-start rounded-lg bg-secondary px-2 py-1">
          <Text className="text-[13px] font-semibold text-foreground">{marksLabel(question.marks)}</Text>
        </View>
      </View>

      <View className="mt-stack flex-row items-center gap-stack pl-[40px]">
        {hideAnswer ? (
          <View className="flex-1" />
        ) : answerOpen ? (
          <Text className="flex-1 text-[13px] font-semibold text-sage">CBSE marking scheme answer</Text>
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: open }}
            onPress={() => {
              tick();
              setOpen((v) => !v);
            }}
            className="min-h-[44px] flex-1 flex-row items-center gap-inline active:opacity-60"
          >
            <Text className="flex-1 text-[15px] font-semibold text-primary">
              {open ? "Hide marking scheme answer" : "Expand Step-by-Step CBSE Marking Scheme Answer"}
            </Text>
            <SymbolView {...symbolProps(open ? "chevron.up" : "chevron.down")} size={16} tintColor={c.primary} />
          </Pressable>
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved ? "Remove from Mistake Vault" : "Mark as tricky"}
          accessibilityState={{ selected: saved }}
          onPress={bookmark}
          className="min-h-[44px] min-w-[44px] items-center justify-center rounded-control active:bg-secondary"
        >
          <SymbolView {...symbolProps(saved ? "bookmark.fill" : "bookmark")} size={22} tintColor={saved ? c.sage : c.mutedForeground} />
        </Pressable>
      </View>

      {shown && !hideAnswer ? (
        <View className="mt-stack gap-item pl-[40px]">
          {question.steps.map((step, i) => (
            <View key={i} className="flex-row gap-stack">
              <Text className="w-[52px] pt-[3px] text-[13px] font-semibold text-sage">Step {i + 1}</Text>
              <Rich className="flex-1 text-[15px] leading-[23px]">{step}</Rich>
            </View>
          ))}
        </View>
      ) : undefined}
      {children}
    </View>
  );
}

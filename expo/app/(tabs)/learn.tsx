import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { FlatList, Pressable, View } from "react-native";

import { Pills } from "@/components/app/Pills";
import { TabHeader } from "@/components/app/TabHeader";
import { Text } from "@/components/ui/Text";
import { type Chapter, CHAPTERS, hasFullContent, type SubjectId, SUBJECTS, subjectById } from "@/lib/content";
import { readable } from "@/lib/layout";
import { useTabInsets } from "@/lib/screen";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

function ChapterRow({ chapter }: { chapter: Chapter }) {
  const c = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: "/chapter/[id]", params: { id: chapter.id } })}
      className="min-h-[64px] flex-row items-center gap-item px-margin active:bg-secondary"
    >
      <Text className="w-[28px] text-[17px] font-semibold text-muted-foreground" style={{ fontVariant: ["tabular-nums"] }}>
        {chapter.n}
      </Text>
      <View className="flex-1 py-item">
        <Text className="text-[17px] text-foreground">{chapter.title}</Text>
        {chapter.group ? <Text className="text-[13px] text-muted-foreground">{chapter.group}</Text> : undefined}
      </View>
      {hasFullContent(chapter.id) ? (
        <View className="rounded-lg bg-sage-soft px-2 py-1">
          <Text className="text-[13px] font-semibold text-sage">High-yield</Text>
        </View>
      ) : undefined}
      <SymbolView {...symbolProps("chevron.right")} size={16} tintColor={c.mutedForeground} />
    </Pressable>
  );
}

export default function LearnScreen() {
  const pad = useTabInsets();
  const [subject, setSubject] = useState<SubjectId>("science");
  const list = CHAPTERS.filter((ch) => ch.subject === subject);
  const detail = subjectById(subject).detail;
  return (
    <FlatList
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, pad]}
      data={list}
      keyExtractor={(ch) => ch.id}
      renderItem={({ item }) => <ChapterRow chapter={item} />}
      ItemSeparatorComponent={() => <View className="ml-[60px] mr-margin h-hairline bg-border" />}
      ListHeaderComponent={
        <View>
          <TabHeader title="Learn" caption="NCERT Class 10" />
          <View className="mt-inset">
            <Pills options={SUBJECTS} value={subject} onChange={setSubject} />
          </View>
          <Text className="mb-stack mt-group px-margin text-[13px] font-medium text-muted-foreground">
            {list.length} chapters{detail ? ` · ${detail}` : ""}
          </Text>
        </View>
      }
    />
  );
}

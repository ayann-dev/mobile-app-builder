import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";

import { DownloadRow } from "@/components/app/DownloadRow";
import { Pills } from "@/components/app/Pills";
import { Surface } from "@/components/app/Surface";
import { TabHeader } from "@/components/app/TabHeader";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { PAPER_SUBJECTS, paperQuestions, type PaperSubjectId, samplePapers, SESSION } from "@/lib/content";
import { readable } from "@/lib/layout";
import { useTabInsets } from "@/lib/screen";
import { CANCELLED_YEAR, PAPER_HOURS, PYQ_YEARS } from "@/lib/study";

const Line = () => <View className="ml-[50px] h-hairline bg-border" />;

export default function PapersScreen() {
  const pad = useTabInsets();
  const [subject, setSubject] = useState<PaperSubjectId>("science");
  const meta = PAPER_SUBJECTS.find((s) => s.id === subject)!;
  return (
    <ScrollView className="flex-1 bg-background" contentInsetAdjustmentBehavior="automatic" contentContainerStyle={[readable, pad]}>
      <TabHeader title="Sample Papers" caption={`Session ${SESSION}`} />
      <View className="mt-inset">
        <Pills options={PAPER_SUBJECTS} value={subject} onChange={setSubject} />
      </View>

      <View className="mt-group gap-item px-margin">
        <Text accessibilityRole="header" className="text-[22px] font-semibold leading-[28px] text-foreground">
          Latest Official CBSE Sample Papers
        </Text>
        {samplePapers(subject).map((paper) => {
          const ready = paperQuestions(paper).length > 0;
          return (
            <Surface key={paper.id} className="overflow-hidden">
              <View className="flex-row items-baseline px-inset pt-inset">
                <Text className="flex-1 text-[17px] font-semibold text-foreground">
                  {meta.name} · {paper.title}
                </Text>
                <Text className="text-[13px] text-muted-foreground">Code {meta.code}</Text>
              </View>
              <View className="mt-stack">
                <DownloadRow id={`${paper.id}-qp`} title="Question Paper PDF" detail={`${SESSION} sample paper`} />
                <Line />
                <DownloadRow id={`${paper.id}-ms`} title="Marking Scheme / Solutions PDF" detail="Official CBSE value points" />
              </View>
              <View className="p-inset pt-stack">
                {ready ? (
                  <Button onPress={() => router.push({ pathname: "/paper/[id]", params: { id: paper.id } })}>Attempt in Interactive Timed Mode</Button>
                ) : (
                  <Text className="text-[13px] text-muted-foreground">
                    Timed mode opens for {meta.name} once its questions are added. It is ready for Science and Maths.
                  </Text>
                )}
                {ready ? <Text className="mt-stack text-center text-[13px] text-muted-foreground">{PAPER_HOURS}-hour timer with instant self-evaluation</Text> : undefined}
              </View>
            </Surface>
          );
        })}
      </View>

      <View className="mt-group px-margin">
        <Text accessibilityRole="header" className="text-[22px] font-semibold leading-[28px] text-foreground">
          Board Question Papers
        </Text>
        <Text className="mt-inline text-[15px] text-muted-foreground">{meta.name}, last 10 years</Text>
        <Surface className="mt-item overflow-hidden">
          {PYQ_YEARS.map((year, i) => (
            <View key={year}>
              {i > 0 ? <Line /> : undefined}
              {year === CANCELLED_YEAR ? (
                <View className="min-h-[60px] justify-center px-inset pl-[50px]">
                  <Text className="text-[17px] text-muted-foreground">{year} Board Exam</Text>
                  <Text className="text-[13px] text-muted-foreground">Exam cancelled, no paper</Text>
                </View>
              ) : (
                <DownloadRow id={`${subject}-board-${year}`} title={`${year} Board Question Paper`} detail="Official CBSE paper" />
              )}
            </View>
          ))}
        </Surface>
      </View>
    </ScrollView>
  );
}

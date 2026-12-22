import { Image } from "expo-image";
import { router } from "expo-router";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Surface } from "@/components/app/Surface";
import { DateField, HeaderActions } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { SESSION } from "@/lib/content";
import { readable } from "@/lib/layout";
import { useStore } from "@/lib/store";
import { space } from "@/lib/theme";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const store = useStore();
  const clear = () => {
    const before = store.startFresh();
    toast.show({ message: "Progress cleared", action: { label: "Undo", onPress: () => store.restore(before) } });
  };
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { paddingHorizontal: space.margin, paddingTop: space.inset, paddingBottom: insets.bottom + space.pause }]}
    >
      <HeaderActions actions={[{ icon: "xmark", label: "Close", onPress: () => router.back() }]} />
      <View className="items-center gap-item">
        <Image source={require("../assets/icon.png")} style={{ width: 84, height: 84, borderRadius: 20 }} contentFit="cover" accessibilityLabel="CBSE Studio" />
        <Text className="text-[28px] font-bold leading-[34px] tracking-tight text-foreground">CBSE Studio</Text>
        <Text className="text-[15px] text-muted-foreground">Created by CBSE Studio</Text>
      </View>

      <Text className="mb-stack mt-group text-[13px] font-medium text-muted-foreground">Settings</Text>
      <Surface className="px-inset">
        <View className="min-h-[52px] justify-center">
          <DateField label="Board exam starts" value={new Date(store.examDate)} onChange={store.setExamDate} />
        </View>
        <View className="min-h-[52px] flex-row items-center border-t-hairline border-border">
          <Text className="flex-1 text-[17px] text-foreground">Class</Text>
          <Text className="text-[17px] text-muted-foreground">CBSE Class 10</Text>
        </View>
        <View className="min-h-[52px] flex-row items-center border-t-hairline border-border">
          <Text className="flex-1 text-[17px] text-foreground">Board session</Text>
          <Text className="text-[17px] text-muted-foreground">{SESSION}</Text>
        </View>
        <View className="min-h-[52px] flex-row items-center border-t-hairline border-border">
          <Text className="flex-1 text-[17px] text-foreground">Ads</Text>
          <Text className="text-[17px] text-muted-foreground">None, ever</Text>
        </View>
      </Surface>

      <Text className="mb-stack mt-group text-[13px] font-medium text-muted-foreground">Your progress</Text>
      <Button variant="tinted" onPress={clear}>
        Start fresh
      </Button>
      <Text className="mt-stack text-[13px] leading-[18px] text-muted-foreground">
        Clears your checklist, understood topics, saved files, focus sessions and Mistake Vault on this phone.
      </Text>
    </ScrollView>
  );
}

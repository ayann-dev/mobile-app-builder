import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

/** A tab's title with the profile button at the top right. */
export function TabHeader({ title, caption }: { title: string; caption?: string }) {
  const c = useThemeColors();
  return (
    <View className="flex-row items-start gap-item px-margin">
      <View className="flex-1">
        {caption ? <Text className="text-[13px] font-medium text-muted-foreground">{caption}</Text> : undefined}
        <Text accessibilityRole="header" className="text-[34px] font-bold leading-[41px] tracking-tight text-foreground">
          {title}
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Profile and settings"
        onPress={() => router.push("/settings")}
        className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-hairline border-border bg-card active:opacity-70"
      >
        <SymbolView {...symbolProps("person.fill")} size={20} tintColor={c.primary} />
      </Pressable>
    </View>
  );
}

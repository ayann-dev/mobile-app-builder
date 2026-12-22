import { SymbolView } from "expo-symbols";
import { useEffect, useRef, useState } from "react";
import { Pressable, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import { Text } from "@/components/ui/Text";
import { success, tick } from "@/lib/haptics";
import { useStore } from "@/lib/store";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

const DURATION = 1400;

/** One file: tap to download, a thin bar while it comes down, a sage badge once it is kept on the phone. */
export function DownloadRow({ id, title, detail }: { id: string; title: string; detail?: string }) {
  const c = useThemeColors();
  const { downloads, saveDownload } = useStore();
  const saved = downloads.includes(id);
  const [busy, setBusy] = useState(false);
  const progress = useSharedValue(0);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (timeout.current && clearTimeout(timeout.current)), []);
  const bar = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));

  const start = () => {
    if (saved || busy) return;
    tick();
    setBusy(true);
    progress.value = 0;
    progress.value = withTiming(1, { duration: DURATION, easing: Easing.out(Easing.cubic) });
    timeout.current = setTimeout(() => {
      setBusy(false);
      saveDownload(id);
      success();
    }, DURATION);
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={saved ? `${title}, saved offline` : `Download ${title}`}
      disabled={saved || busy}
      onPress={start}
      className="min-h-[60px] justify-center px-inset active:bg-secondary"
    >
      <View className="flex-row items-center gap-item py-stack">
        <SymbolView {...symbolProps("doc.text")} size={22} tintColor={c.mutedForeground} />
        <View className="flex-1">
          <Text className="text-[17px] text-foreground">{title}</Text>
          {detail ? <Text className="text-[13px] text-muted-foreground">{busy ? "Downloading…" : detail}</Text> : undefined}
        </View>
        {saved ? (
          <View className="flex-row items-center gap-inline rounded-lg bg-sage-soft px-2 py-1">
            <SymbolView {...symbolProps("checkmark.circle.fill")} size={14} tintColor={c.sage} />
            <Text className="text-[13px] font-semibold text-sage">Saved offline</Text>
          </View>
        ) : (
          <SymbolView {...symbolProps("square.and.arrow.down")} size={22} tintColor={busy ? c.mutedForeground : c.primary} />
        )}
      </View>
      {busy ? (
        <View className="mb-stack h-[3px] overflow-hidden rounded-full bg-muted">
          <Animated.View className="h-[3px] rounded-full bg-primary" style={bar} />
        </View>
      ) : undefined}
    </Pressable>
  );
}

import { Pressable, ScrollView } from "react-native";

import { Text } from "@/components/ui/Text";
import { tick } from "@/lib/haptics";
import { space } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface PillsProps<T extends string> {
  options: { id: T; name: string }[];
  value: T;
  onChange: (id: T) => void;
}

/** One row of filter pills that scrolls sideways past the screen edge. */
export function Pills<T extends string>({ options, value, onChange }: PillsProps<T>) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: space.margin, gap: space.stack }}>
      {options.map((o) => {
        const selected = o.id === value;
        return (
          <Pressable
            key={o.id}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => {
              if (selected) return;
              tick();
              onChange(o.id);
            }}
            className={cn(
              "min-h-[44px] items-center justify-center rounded-control px-4 active:opacity-80",
              selected ? "bg-primary" : "border-hairline border-border bg-card",
            )}
          >
            <Text className={cn("text-[15px]", selected ? "font-semibold text-primary-foreground" : "text-foreground")}>{o.name}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

import { Text as RNText } from "react-native";

import { Text } from "@/components/ui/Text";
import { splitKeywords } from "@/lib/study";
import { cn } from "@/lib/utils";

/** Body text with CBSE marking-scheme keywords set in sage on a soft sage ground. */
export function Rich({ children, className }: { children: string; className?: string }) {
  return (
    <Text className={cn("text-[17px] leading-[25px] text-foreground", className)}>
      {splitKeywords(children).map((part, i) =>
        part.key ? (
          <RNText key={i} className="bg-sage-soft font-semibold text-sage">
            {part.text}
          </RNText>
        ) : (
          part.text
        ),
      )}
    </Text>
  );
}

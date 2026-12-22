import { View, type ViewProps } from "react-native";

import { useDepth } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** The app's card: white, 20 pt corners, a hairline edge and a whisper of shadow. */
export function Surface({ className, style, ...props }: ViewProps) {
  const depth = useDepth();
  return <View className={cn("rounded-card border-hairline border-border bg-card", className)} style={[depth, style]} {...props} />;
}

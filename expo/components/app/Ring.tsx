import type { ReactNode } from "react";
import { View } from "react-native";
import Svg, { Circle } from "react-native-svg";

import { useThemeColors } from "@/lib/theme";

interface RingProps {
  /** 0 to 1. */
  progress: number;
  size: number;
  stroke?: number;
  color?: string;
  accessibilityLabel: string;
  children?: ReactNode;
}

/** A thin ring that fills clockwise from the top, with whatever it measures set in its centre. */
export function Ring({ progress, size, stroke = 8, color, accessibilityLabel, children }: RingProps) {
  const c = useThemeColors();
  const r = (size - stroke) / 2;
  const around = 2 * Math.PI * r;
  const p = Math.min(1, Math.max(0, progress));
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={accessibilityLabel} style={{ width: size, height: size }} className="items-center justify-center">
      <Svg width={size} height={size} style={{ position: "absolute", transform: [{ rotate: "-90deg" }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={c.muted} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color ?? c.primary}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${around} ${around}`}
          strokeDashoffset={around * (1 - p)}
          fill="none"
        />
      </Svg>
      {children}
    </View>
  );
}

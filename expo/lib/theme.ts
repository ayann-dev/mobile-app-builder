import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet, type ViewStyle } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
// CBSE Studio: a calm board-paper desk. Slate indigo is the one committed colour; sage marks value points and what is done.
export const palette = {
  light: {
    background: "#fbfbfd",
    foreground: "#1d1d1f",
    card: "#ffffff",
    cardForeground: "#1d1d1f",
    primary: "#2c3e50",
    primaryForeground: "#ffffff",
    secondary: "#f0f0f3",
    secondaryForeground: "#1d1d1f",
    muted: "#f0f0f3",
    mutedForeground: "#6e6e73",
    destructive: "#d70015",
    destructiveForeground: "#ffffff",
    border: "#e5e5ea",
    input: "#f0f0f3",
    sage: "#2e7d32",
    sageSoft: "#e8f5e9",
  },
  dark: {
    background: "#0b0c0e",
    foreground: "#f5f5f7",
    card: "#1c1c1e",
    cardForeground: "#f5f5f7",
    primary: "#afc3d8",
    primaryForeground: "#14202b",
    secondary: "#2c2c2e",
    secondaryForeground: "#f5f5f7",
    muted: "#2c2c2e",
    mutedForeground: "#a1a1a6",
    destructive: "#ff453a",
    destructiveForeground: "#000000",
    border: "#38383a",
    input: "#2c2c2e",
    sage: "#81c784",
    sageSoft: "#1b3a1e",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

/** Whisper-soft lift for cards on the alabaster ground; the dark appearance relies on its hairline ring instead. */
export function useDepth(): ViewStyle {
  const dark = useAppColorScheme() === "dark";
  if (dark) return {};
  return { shadowColor: "#1d1d1f", shadowOpacity: 0.06, shadowRadius: 14, shadowOffset: { width: 0, height: 4 }, elevation: 2 };
}

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};

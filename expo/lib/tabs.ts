import type { AndroidSymbol, SFSymbol } from "expo-symbols";

export interface AppTab {
  name: string;
  title: string;
  sf: { default: SFSymbol; selected: SFSymbol };
  md: AndroidSymbol;
}

// One list for both tab layouts, so Quick view and the phones cannot drift apart.
export const TABS: AppTab[] = [
  { name: "index", title: "Today", sf: { default: "sun.max", selected: "sun.max.fill" }, md: "light_mode" },
  { name: "learn", title: "Learn", sf: { default: "book", selected: "book.fill" }, md: "menu_book" },
  { name: "papers", title: "Papers", sf: { default: "doc.text", selected: "doc.text.fill" }, md: "description" },
  { name: "focus", title: "Focus", sf: { default: "timer", selected: "timer" }, md: "timer" },
];

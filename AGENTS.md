
## Mobile app (expo/)
- The product is one Expo phone app under `expo/`; there is no web app or backend. Why: the user asked for an iPhone and Android app only.
- Study content (subjects, chapters, topics, questions, papers) lives in `expo/lib/content.ts`; rules that compute from it (marks, year trend, countdown, scoring, timer lengths) live in `expo/lib/study.ts` with tests in `expo/lib/study.test.ts`, and import no `react-native`. Why: `bun test` can then check them.
- Student progress is kept on the phone through `expo/lib/store.tsx` (AsyncStorage), never in screen state. Why: one source for Today, Learn, Papers and Focus.
- Tabs are defined once in `expo/lib/tabs.ts` and mapped by both tab layouts. Why: Quick view and the phones cannot drift apart.
- App-specific building blocks go in `expo/components/app/`; colours come from the tokens in `expo/global.css` mirrored in `expo/lib/theme.ts`. Why: keeps light and dark in step.

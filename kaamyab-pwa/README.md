# Kaamyab — Progressive Web App (converted from the Expo React Native app)

This is the same Kaamyab app (`kaamyab-native`) converted into an installable,
offline-capable Progressive Web App — **without rewriting the UI or business
logic**. It runs on iOS, Android, *and* the web from one codebase.

## Migration strategy (what was done, and why)

**1. Codebase audit first.** Every screen/component was checked for
React Native APIs that don't work on the web. Result: the app only uses
`View`, `Text`, `ScrollView`, `TouchableOpacity`, `TextInput`, `Modal`,
`SafeAreaView`, `StyleSheet`, `Linking`, `@react-native-async-storage/async-storage`,
`@react-native-picker/picker`, and `expo-status-bar` — every one of these
already ships an official web implementation. No camera, maps, native
gestures, or other native-only modules are used anywhere.

**2. Chosen approach: Expo Web (`react-native-web`), not a rewrite to plain
React + React Router.** Because the audit found no incompatible APIs,
rewriting to a separate React DOM app (like your typical React Router SPA)
would have thrown away 100% of the working UI/logic to rebuild it by hand —
more work, more bugs, and two codebases to maintain forever after. Expo Web
compiles the *exact same* `View`/`Text`/`StyleSheet` components to real
`<div>`/`<span>`/CSS in the browser via `react-native-web`, so the branding,
colors, spacing, and behavior are identical by construction, and any future
fix or feature is written once for all three platforms.

  *(If you ever want distinct, indexable URLs per screen — e.g. for SEO —
  that requires **Expo Router**'s file-based routing, which is a bigger
  structural change to how screens are organized. Happy to do that as a
  follow-up if it becomes a priority; see "SEO" note below.)*

**3. Added the PWA layer by hand.** Current Expo (Metro-based web, no
Expo Router in this project) does **not** auto-generate a manifest or
service worker — that auto-generation only existed in the older, now
legacy `@expo/webpack-config` tool. So this was added manually:
  - `public/manifest.json` — installability metadata
  - `public/index.html` — custom HTML shell (meta tags, theme-color,
    Apple "add to home screen" tags, a branded splash screen shown before
    the JS bundle hydrates)
  - `public/sw.js` — a hand-written service worker (network-first,
    cache-fallback) for offline support, registered from `index.html`
  - `public/icons/` + `public/favicon.png` — real generated app icons
    (192/512/512-maskable/apple-touch) in the brand blue

**4. Responsiveness.** Added a `useWindowDimensions` check in `App.js`:
on phones/narrow browsers the app is full-bleed exactly like the native
app; on tablets/desktop (≥700px) it centers itself in a 430px "app card"
with a shadow, similar to how Facebook/Twitter's own web apps present a
mobile-style layout on desktop, rather than stretching mobile UI edge to
edge on a 27" monitor.

**5. Code splitting.** `App.js` now lazy-loads `Onboarding`, `WorkerDetail`,
`Profile`, `ComposerModal`, and `ReviewModal` with `React.lazy`/`Suspense`.
Verified with `npm run build:web` — Metro actually emits these as separate
JS chunks (6 bundles total instead of 1), so this genuinely reduces the
initial bundle size, not just component-mount cost.

**6. Nothing else changed.** `AppContext`, `storage.js` (AsyncStorage
already has a web implementation backed by `localStorage`), all screens,
and all components are untouched — same file, same code, all three platforms.

## Run it

```bash
npm install

# Native, exactly as before:
npx expo start          # scan QR with Expo Go

# Web / PWA:
npm run web              # dev server at http://localhost:8081 (or similar)
npm run build:web        # production build → ./dist
npx serve dist           # try the production build locally
```

Open the dev/build URL in Chrome or Edge and you'll see an **install icon**
in the address bar (desktop) or an "Add to Home Screen" prompt (mobile) —
that's the manifest + service worker working.

## Testing checklist (what to verify after `npm run build:web` + `npx serve dist`)

- [ ] Splash → pick "Looking for Work" / "Need a Worker" → onboarding form submits
- [ ] Feed loads with seeded posts; composer opens and posts successfully
- [ ] Like / comment on a post persists after refresh (localStorage-backed)
- [ ] Search screen filters by city/skill
- [ ] Worker detail page: Call/WhatsApp links, review submission
- [ ] Profile edit saves and persists after refresh
- [ ] Language toggle (EN/UR) works
- [ ] Resize the browser — narrow = mobile layout, wide = centered card
- [ ] DevTools → Application tab → Manifest shows correctly, Service Worker is "activated"
- [ ] Turn off network in DevTools, reload — app shell still opens

## Known limitations / honest tradeoffs

- **No distinct per-screen URLs.** Navigation is still in-memory React state
  (same as the native app), so there's nothing for a search engine to index
  beyond the single home URL. If SEO across screens matters, that needs
  Expo Router (file-based routes) — a separate, larger migration.
- **Service workers can go stale.** The included `sw.js` uses network-first
  with a cache fallback (safer than cache-first), but during active
  development keep DevTools → Application → "Update on reload" checked, or
  you'll sometimes see an old build.
- **Urdu font.** Renders with the system font, not a custom Nastaliq
  calligraphic font (same as the native app already was) — see the note in
  the original `kaamyab-native` README if you want to add one via
  `expo-font` + `@expo-google-fonts/noto-nastaliq-urdu`.

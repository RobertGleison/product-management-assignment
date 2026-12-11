# BookChamp Android app

The clickable [mockup](../mockup/) as an installable Android app: React + TypeScript + Vite, wrapped by Capacitor.
There is no backend: all data is fake. Whatever you do (reading sessions, chat messages, new groups, votes, goals) is saved on the phone. **Profile → Reset demo** puts the original data back.

## Run in a browser

```bash
npm install
npm run dev          # http://localhost:5173
```

## Build the APK

You need JDK 21 and the Android SDK (`brew install openjdk@21 && brew install --cask android-commandlinetools`, then `sdkmanager "platform-tools" "platforms;android-37.0" "build-tools;37.0.0"`).

```bash
npm run apk          # writes app/BookChamp.apk (debug-signed)
```

## Install on the phone

**USB:** turn on *Developer options* (Settings → About phone → Software information → tap *Build number* 7 times), then *USB debugging*. Plug the phone in, accept the prompt, and run:

```bash
npm run install:phone
```

**No cable:** send `BookChamp.apk` to the phone (Quick Share, Drive, email), open it, and allow *Install unknown apps* for the app you opened it from.

## How it's built

- `src/screens/`: one component per mockup screen. Each was generated from `mockup/*.dc.html`, with the mockup's screen logic kept as a small `Logic` class run by `src/dc/runtime.ts`.
- `src/store/AppStore.tsx`: the demo state (timer, minutes, streak, chats, groups, votes, goals), saved to `localStorage`.
- `src/components/`: shared pieces (TopBar, TabBar, NowPill, Pet, Cover, Medal).
- `android/.../ReadingNotificationPlugin.java`: an ongoing notification with a live clock while the reading timer runs (the Android version of the iOS Live Activity). Tapping it opens the Timer.

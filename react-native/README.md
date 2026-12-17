# Srijon Inventory System — Mobile app

A React Native app for managing products, categories and stock from your phone. It has the same features as the [website](../react-web/README.md) and uses the same local API, so changes show up in both.

## Before you start

- [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/) **22.15.1**. Older versions (like Node 20) can crash Metro with `Promise.withResolvers is not a function`.
- **Android:** JDK 17 and [Android Studio](https://developer.android.com/studio). In SDK Manager install SDK Platform 37, Build Tools 37.0.0, Platform Tools and NDK 28.2.13676358. Set `ANDROID_HOME` to your SDK folder and add `platform-tools` to your PATH.
- **iOS (Mac only):** Xcode, Ruby and Bundler.
- An Android emulator, or a phone with USB debugging on. Run `adb devices` — it should list your device as `device`.

No database, API key or `.env` file is needed.

## 1. Get the code

```sh
git clone https://github.com/csrijon/Product-Inventory-Management-Application.git
cd Product-Inventory-Management-Application
```

No Git? Use **Code → Download ZIP** on GitHub, unzip it, and open a terminal in that folder.

Keep the whole folder together. The app reads its colors from `shared/colors.json` and the API from `server.mjs`, both outside `react-native`.

## 2. Install

```sh
cd react-native
npm install
```

## 3. Run on Android

You'll use three terminals. Keep the first two open.

**Terminal 1 — the API** (from the project root):

```sh
node server.mjs
```

It prints nothing, and that's fine. To check it, open <http://127.0.0.1:4100/api/products> on your computer — you should see a list or `[]`. If the website is already running, the API is already up.

**Terminal 2 — Metro:**

```sh
cd react-native
npm start
```

**Terminal 3 — build and launch:**

```sh
cd react-native
adb reverse tcp:4100 tcp:4100
adb reverse tcp:8081 tcp:8081
npm run android
```

The first build downloads a lot and can take several minutes. The two `adb reverse` lines let your phone reach the API (4100) and Metro (8081) on your computer. Run them again whenever you reconnect the device.

Tap **Open demo** to get in. The login is just for show.

## 4. Run on iOS (Mac only)

Start the API and Metro as above, then:

```sh
cd react-native
bundle install
cd ios
bundle exec pod install
cd ..
npm run ios
```

Use the simulator. A real iPhone can't reach `127.0.0.1` on your Mac.

## Try it out

1. **Categories** → add *Stationery*.
2. **Products** → add *Pen*, SKU *PEN-01*, price *25*, quantity *8*.
3. **Inventory** → pick the pen and reduce stock by *3*. The balance should be 5.
4. Changed something on the website? Tap the refresh icon in the app to see it.

## Checks

```sh
npm run lint
npm test
npx tsc --noEmit
```

## If something goes wrong

| Problem | Try this |
| --- | --- |
| Inventory unavailable | Make sure the API is running, then run `adb reverse tcp:4100 tcp:4100` again. `adb reverse --list` shows what's connected. |
| Port 4100 already in use | The API is already running. Just use it. |
| Metro crashes on start | Check you're on Node 22.15.1 (`nvm use` inside `react-native` works if you use nvm). |
| Metro can't find `shared/colors.json` | You only have part of the repo. Clone the whole thing, then `npm start -- --reset-cache`. |
| Android SDK not found | Set `ANDROID_HOME`, or put `sdk.dir=/path/to/Android/Sdk` in `android/local.properties`. |
| `Permission denied` for `gradlew` | Run `chmod +x android/gradlew`. |
| App stuck on a red error screen | Press `r` in the Metro terminal to reload. |

For the full API reference, see the [main README](../README.md#api).

---

© 2026 Srijon Chowdhury. All rights reserved.

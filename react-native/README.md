# Srijon Inventory System — Mobile app

The React Native app for the inventory system. Setup, API docs and troubleshooting are in the [main README](../README.md).

## Run on Android

Needs Node 22.15.1, JDK 17, the Android SDK, and an emulator or USB device (`adb devices` should list it).

1. From the project root: `node server.mjs`
2. In this folder:

```sh
npm install
npm start
```

3. In another terminal here:

```sh
adb reverse tcp:4100 tcp:4100
adb reverse tcp:8081 tcp:8081
npm run android
```

Tap **Open demo** to sign in. The refresh icon reloads data changed on the web.

## Run on iOS (Mac)

```sh
bundle install
cd ios && bundle exec pod install && cd ..
npm run ios
```

A physical iPhone can't reach the API on `127.0.0.1`; use the simulator.

## Checks

```sh
npm run lint
npm test
npx tsc --noEmit
```

## Layout

- `src/screens/` – screens, `src/components/` – shared UI
- `src/navigation/Workspace.jsx` – tabs and navigation
- `src/hooks/useShop.js` – loads data and refreshes after changes
- `src/services/api.js` – calls the API in `../server.mjs`

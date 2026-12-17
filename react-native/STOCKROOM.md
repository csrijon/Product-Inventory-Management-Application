# Stockroom mobile

This practice app shares the website’s local API. Changes made in either client affect the same inventory. Use sample records only. Sign-in is a UI demo.

## Android development

Use Node 22.15.1, JDK 17 and the Android SDK. Install dependencies with `npm ci` from the mobile directory if needed. Use an Android debug build.

1. From the parent project directory, run `node server.mjs` once. If it is already running, leave it running. Verify that http://127.0.0.1:4100/api/products returns JSON.
2. Start the emulator or connect a USB debugging device. Confirm it appears under `adb devices`.
3. Run `adb reverse tcp:4100 tcp:4100` to connect the app to the local API. Repeat after reconnecting.
4. From the mobile directory run `npm start`. In another terminal in that directory, run `npm run android`.
5. Tap **Explore demo workspace**. If there is no data, create a category before adding a product. Tap the refresh icon after making changes on the web.

## iOS simulator

Use macOS and Xcode. Run `bundle install` from the mobile directory and `bundle exec pod install` inside ios. Start the API and Metro, then run `npm run ios` from the mobile directory. The simulator uses the Mac's loopback address. A physical phone requires a reachable API host.

## Project layout

App.tsx manages the demo session. The native stack and bottom navigation live in src/navigation. Screens use reusable controls from src/components. The shop context and hooks provide API data, loading states and actions. The API address is defined in src/services/api.js.

Run `npm test -- --runInBand`, `npm run lint` and `npx tsc --noEmit` for local checks.

# Deploying **Happy kid ABD** as an Android APK & Google Play Store App

This app is configured as an installable offline-capable **Progressive Web App (PWA)** and includes **Capacitor** config (`capacitor.config.ts`) so you can ship it as an Android `.apk` (for direct install/testing) and a Google Play `.aab` (App Bundle).

- **App Name**: Happy kid ABD
- **Android Package ID**: `com.happykidabd.puzzle`
- **Web Build Output**: `dist/`

---

## Option 1: Fastest — PWABuilder or Bubblewrap TWA (No Android Studio needed)

1. Publish/share your app to get your public **HTTPS URL**.
2. Open **[pwabuilder.com](https://www.pwabuilder.com)**, paste your live HTTPS URL, and click **Start**.
3. Choose **Package for Stores → Android**, keep the app ID `com.happykidabd.puzzle`, and download the ZIP containing:
   - Signed `.apk` (install directly on any Android phone)
   - Signed `.aab` (upload to Google Play Console)

Or run Google's Bubblewrap CLI locally:

```bash
npx @bubblewrap/cli init --manifest https://<YOUR-APP-URL>/manifest.webmanifest
npx @bubblewrap/cli build
```

---

## Option 2: Fully Offline Native APK / AAB with Capacitor + Android Studio

Export this project folder to a computer with Node.js and Android Studio, then run:

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

Inside Android Studio:
- **Direct APK**: `Build → Build Bundle(s) / APK(s) → Build APK(s)`
- **Google Play Bundle (`.aab`)**: `Build → Generate Signed Bundle / APK → Android App Bundle`

---

## Google Play Console Checklist (Kids / Families App)

1. Create an app in **[Google Play Console](https://play.google.com/console)** named **Happy kid ABD**.
2. Upload your signed `.aab` under **Testing → Internal testing** or **Production**.
3. Complete the **App Content → Target Audience (Families Policy)** and **Data Safety** forms (this game stores progress strictly on-device in `localStorage` and collects no personal data).
4. Add your 512×512 store icon (`public/pwa-512x512.png`), screenshots, and submit for review.

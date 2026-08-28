# Nexus PWA 🚀

A modern, offline-first **Progressive Web App (PWA)** built with **React 19, TypeScript, and Vite**.

---

## ✨ Features

- ⚡ **Offline-First & Lightning Fast**: Pre-caches static application assets with Workbox Service Worker (`vite-plugin-pwa`).
- 📱 **Installable PWA**: Complete Web App Manifest with icons, shortcuts, standalone display mode, and custom install triggers.
- 🔄 **Auto-Updates & Reload Prompt**: Seamless notification toast when a new app version is available.
- 📶 **Real-Time Network Status**: Dynamic online / offline status badge and toast alerts.
- ✅ **Offline Task Manager**: Create, filter, and organize tasks with confetti animations and local persistence.
- 📝 **Scratchpad & Notes**: Offline notes editor with real-time auto-saving and word counting.
- 🛠️ **Hardware / Native APIs**: Interactive playground testing Badging API, Web Share API, Haptic Vibration API, Storage Quota, and Notifications.
- 🎨 **Glassmorphism Aesthetic**: Dark & Light mode toggle with modern typography and sleek translucent cards.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Build & Test PWA Locally
```bash
npm run build
npm run preview
```

Open [http://localhost:4173](http://localhost:4173) (or the port shown in your terminal) to test offline caching, Service Workers, and PWA installation.

---

## 🛠️ Testing Offline & Installability

1. Open DevTools (`F12` or `Ctrl+Shift+I`).
2. Go to the **Application** tab -> **Service Workers** to inspect the active service worker.
3. Check the **Offline** checkbox in DevTools or turn off your network connection — reload and observe the app working seamlessly offline!
4. Click **Install App** in the navigation header or the browser address bar to install to your Desktop or Home Screen.

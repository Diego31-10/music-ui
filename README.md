# music-ui

![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-54-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![NativeWind](https://img.shields.io/badge/NativeWind-4.2-38BDF8?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Status-MVP-yellow)

## 📖 Overview

**music-ui** is a Spotify-inspired mobile application UI built with React Native and Expo. It demonstrates a polished, dark-themed music streaming interface — including authentication screens, genre browsing, music cards, and tab-based navigation — targeting both Android and Web platforms.

The project addresses the challenge of building a cohesive, production-quality mobile UI from scratch, using modern tooling and utility-first styling within the React Native ecosystem.

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native 0.81 + Expo 54 |
| Language | TypeScript 5.9 |
| Routing | Expo Router (file-based) |
| Styling | NativeWind 4 (TailwindCSS for React Native) |
| Icons | @expo/vector-icons (Ionicons) |
| Navigation | React Navigation (Bottom Tabs) |
| Platform | Android · Web |

## ✨ Features

- **Authentication flow** — Login and Register screens with toggle between forms, simulated async login, and navigation to the main dashboard.
- **Music card component** — Reusable `MusicCard` component displaying track title, artist, genre icon, and a play button.
- **Genre browser** — `TipoMusicaComponent` lists curated musical genres (Rock, Pop, Hip-Hop, Jazz, Electronic) with tap-to-play navigation.
- **Info panel** — `InfoComponent` surfaces top artists, favourite tracks, and personalised playlists in a structured card layout.
- **Tab navigation dashboard** — File-based routing with a bottom-tab layout for seamless in-app navigation.
- **Dark theme** — Consistent Spotify-inspired dark palette applied globally via NativeWind utility classes.

## ⚙️ Technical Decisions

- **Expo Router over React Navigation manually configured** — File-based routing reduces boilerplate, enforces a clear directory structure, and enables deep linking out of the box without additional configuration.
- **NativeWind (TailwindCSS) over StyleSheet API** — Utility-first classes accelerate UI iteration, keep component files concise, and provide design-system consistency without managing a separate theme object.

## 🚀 Installation

**Prerequisites:** Node.js ≥ 18, npm ≥ 9, and the [Expo Go](https://expo.dev/go) app on your device or an Android emulator.

```bash
# 1. Clone the repository
git clone https://github.com/Diego31-10/music-ui.git
cd music-ui

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

## 📱 Usage

| Command | Description |
|---|---|
| `npm start` | Start Expo dev server (scan QR with Expo Go) |
| `npm run android` | Launch on connected Android device / emulator |
| `npm run web` | Open in browser |
| `npm run lint` | Run ESLint |

After launching, the app opens on the **Login / Register** screen. Enter any credentials and tap **Inicia Sesión** to navigate to the main dashboard, where you can browse music genres and explore the info panel.

## 🎓 Learning Outcomes

- Applied **file-based routing** with Expo Router to structure a multi-screen mobile application without manual navigator configuration.
- Integrated **NativeWind** into a React Native + TypeScript project, including proper Metro and Babel configuration.
- Practised **component decomposition** — separating concerns into focused, reusable components (`MusicCard`, `LoginForm`, `RegisterForm`, `TipoMusicaComponent`, `InfoComponent`).
- Gained hands-on experience targeting both **Android and Web** from a single React Native codebase using Expo's universal platform support.

## 👤 Author

**Diego Torres**
- GitHub: [@Diego31-10](https://github.com/Diego31-10)

## 📄 License

This project is licensed under the [MIT License](./LICENSE) © 2026 Diego Torres.

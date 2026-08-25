# Food AI — Mobile Application

React Native + TypeScript mobile application for Android and iOS.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | React Native 0.87 |
| Language | TypeScript 5 |
| Navigation | React Navigation 6 |
| HTTP Client | Axios |
| State | React hooks (Phase 0) |
| Environment | react-native-dotenv |

---

## Prerequisites

### Both Platforms
- **Node.js** ≥ 18.x — [nodejs.org](https://nodejs.org)
- **npm** ≥ 9
- **React Native environment** — [React Native Setup Guide](https://reactnative.dev/docs/set-up-your-environment)
- **Food AI Backend** running locally on port 3000

### Android
- **Java JDK 17** — OpenJDK recommended
- **Android Studio** with an emulator configured (or a physical device)
- **ANDROID_HOME** environment variable set
  ```bash
  export ANDROID_HOME=$HOME/Library/Android/sdk
  export PATH=$PATH:$ANDROID_HOME/emulator
  export PATH=$PATH:$ANDROID_HOME/platform-tools
  ```

### iOS (macOS only)
- **Xcode** 14+ from the App Store
- **CocoaPods** — not installed by default:
  ```bash
  sudo gem install cocoapods
  ```
  Then run pod install:
  ```bash
  cd ios && bundle exec pod install && cd ..
  ```

---

## Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd Food-App-Frontend

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env if needed (default works for Android emulator)
```

---

## Environment Configuration

Copy `.env.example` to `.env`:

| Variable | Description | Default |
|---|---|---|
| `API_BASE_URL` | Backend API base URL | `http://10.0.2.2:3000` |
| `ENVIRONMENT` | App environment | `development` |

### URL by device type

| Device | API_BASE_URL |
|---|---|
| Android emulator | `http://10.0.2.2:3000` |
| iOS simulator | `http://localhost:3000` |
| Physical Android/iOS | `http://<your-local-ip>:3000` |

---

## Running the App

### Start Metro bundler

```bash
npm start
```

### Android

```bash
# Make sure an emulator is running or a device is connected
npx react-native run-android
```

### iOS (requires CocoaPods installed)

```bash
cd ios && bundle exec pod install && cd ..
npx react-native run-ios
```

---

## Project Structure

```
src/
  api/
    client.ts       # Centralized Axios instance
    endpoints.ts    # All API endpoint paths
  config/
    env.ts          # Environment variable access
  constants/
    index.ts        # App-wide constants
  navigation/
    RootNavigator.tsx  # Navigation stack root
  screens/
    HomeScreen.tsx  # Phase 0 home / API status screen
  services/
    healthService.ts   # Backend health check
  theme/
    colors.ts       # Color palette & semantic tokens
    typography.ts   # Font sizes, weights, text styles
    spacing.ts      # 8pt spacing grid
    radius.ts       # Border radius tokens
    shadows.ts      # Cross-platform shadow tokens
    index.ts        # Barrel export
  types/
    index.ts        # Shared TypeScript interfaces
    env.d.ts        # @env module type declarations
  utils/
    errorUtils.ts   # API error normalization
App.tsx             # Root component
index.js            # Entry point
```

---

## Design System

The app uses a centralized theme located in `src/theme/`:

```typescript
import { colors, spacing, radius, shadows, textStyles } from './theme';
```

**Color palette**: Forest green, sage green, warm cream, off-white  
**Typography**: Modular scale with pre-composed text style tokens  
**Spacing**: 8pt grid  
**Shadows**: Cross-platform (iOS shadow props + Android elevation)

---

## Backend Connectivity

The app communicates with the Food AI Backend API. On the Home screen, it
calls `GET /api/v1/health` to confirm connectivity.

Make sure the backend is running before launching the app:

```bash
# In the Food-App-Backend directory
npm run dev
```

---

## Git Hygiene

- `.env` is gitignored — never commit secrets
- `node_modules/` is gitignored
- Use `.env.example` as the template

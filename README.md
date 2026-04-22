# Kloudius - User Authentication App

A React Native application built with TypeScript that demonstrates authentication flows using React Context API, React Navigation, and AsyncStorage for session persistence.

---

## Features

- User signup with name, email, and password
- User login with email and password validation
- Global authentication state managed through React Context API
- Session persistence using AsyncStorage (user stays logged in after closing the app)
- Home screen displaying the logged-in user's name and email
- Logout with confirmation dialog
- Password visibility toggle on both Login and Signup screens
- Form validation with descriptive error messages

---

## Prerequisites

The React Native CLI requires platform-specific tooling. Follow the official environment setup guide for your operating system before proceeding:

https://reactnative.dev/docs/environment-setup

The summary of what you need:

### All platforms
- **Node.js** v18 or later — https://nodejs.org
- **Watchman** (macOS/Linux) — `brew install watchman`

### Android development
- **Java Development Kit (JDK) 17** — recommended via SDKMAN or directly from https://adoptium.net
- **Android Studio** with the Android SDK, Android SDK Platform 34, and an Android Virtual Device (AVD) configured
- Environment variables:
  ```bash
  export ANDROID_HOME=$HOME/Library/Android/sdk   # macOS
  export PATH=$PATH:$ANDROID_HOME/emulator
  export PATH=$PATH:$ANDROID_HOME/platform-tools
  ```

### iOS development (macOS only)
- **Xcode 14** or later from the Mac App Store
- **Xcode Command Line Tools**: `xcode-select --install`
- **CocoaPods**: `sudo gem install cocoapods`

---

## Project Setup

### 1. Initialize a new React Native project

React Native CLI creates the native Android and iOS folders for you. Run the following command in the directory where you want to keep your projects:

```bash
npx react-native@0.74.5 init kloudius --version 0.74.5
```

This scaffolds a fresh React Native TypeScript project. Once it finishes:

```bash
cd kloudius
```

### 2. Replace the source files

Copy the following files from this repository into the newly created `kloudius` folder, replacing any files with the same name and adding the `src/` folder:

```
App.tsx
index.js
app.json
babel.config.js
metro.config.js
tsconfig.json
package.json
src/
  context/AuthContext.tsx
  navigation/AppNavigator.tsx
  screens/LoginScreen.tsx
  screens/SignupScreen.tsx
  screens/HomeScreen.tsx
  types/index.ts
```

### 3. Install dependencies

```bash
npm install
```

This installs all packages defined in `package.json`, including:

- `react-native` — core framework
- `@react-navigation/native` and `@react-navigation/native-stack` — screen navigation
- `react-native-screens` and `react-native-safe-area-context` — required by React Navigation
- `@react-native-async-storage/async-storage` — local storage for session persistence

### 4. Install iOS native dependencies (macOS only)

```bash
cd ios
bundle exec pod install
cd ..
```

If `bundle exec` is not available, try:

```bash
cd ios
pod install
cd ..
```

---

## Running the App

### Start Metro (JavaScript bundler)

Open a terminal in the project root and start the Metro bundler:

```bash
npm start
```

Keep this terminal running. Open a second terminal to launch the app on a device or emulator.

### Run on Android

Make sure an Android emulator is running (open Android Studio > Device Manager > Start) or a physical device is connected with USB debugging enabled.

```bash
npm run android
```

### Run on iOS (macOS only)

Make sure Xcode is installed and you have a simulator or a physical device connected.

```bash
npm run ios
```

To target a specific simulator:

```bash
npx react-native run-ios --simulator="iPhone 15"
```

---

## Project Structure

```
kloudius/
├── index.js                       # App entry point, registers the root component
├── App.tsx                        # Root component, wraps app in providers
├── app.json                       # App name referenced by index.js
├── babel.config.js                # Babel configuration
├── metro.config.js                # Metro bundler configuration
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
├── android/                       # Generated native Android project
├── ios/                           # Generated native iOS project
└── src/
    ├── context/
    │   └── AuthContext.tsx        # Auth state, login, signup, logout logic
    ├── navigation/
    │   └── AppNavigator.tsx       # Stack navigator, auth-gated routing
    ├── screens/
    │   ├── LoginScreen.tsx        # Login form with validation
    │   ├── SignupScreen.tsx       # Signup form with validation
    │   └── HomeScreen.tsx         # Logged-in user profile and logout
    └── types/
        └── index.ts               # Shared TypeScript types and interfaces
```

---

## Authentication Flow

1. On first launch, the app checks AsyncStorage for a persisted session.
2. If no session exists, the Login screen is shown.
3. From Login, the user can navigate to Signup.
4. After a successful signup, the user is automatically logged in and taken to the Home screen.
5. After a successful login, the user is taken to the Home screen.
6. On the Home screen, pressing Logout clears the session and returns to Login.
7. If a session exists in AsyncStorage (app was closed while logged in), the Home screen is shown directly.

---

## Implemented Requirements

### Authentication Context

- `AuthContext` created using React's `createContext` and `useContext` APIs
- Exposes `login`, `signup`, `logout` functions and the current `user` state
- Session is persisted to AsyncStorage under the key `@auth_current_user`
- Registered users are stored locally under the key `@auth_users`

### Login Screen

- Input fields: Email, Password
- Validation: empty fields, invalid email format
- Error: shows "Incorrect email or password" for wrong credentials
- "Go to Signup" button navigates to the Signup screen
- Password visibility toggle (eye icon)

### Signup Screen

- Input fields: Full Name, Email, Password
- Validation:
  - Missing fields
  - Invalid email format
  - Password shorter than 6 characters
  - Duplicate email address
- "Go to Login" button navigates back to the Login screen
- Password visibility toggle (eye icon)

### Home Screen

- Displays the logged-in user's name and email
- Shows avatar initials derived from the user's name
- "Logout" button with a confirmation dialog

### Persist Authentication

- AsyncStorage stores the current session so the user remains logged in after the app is closed and reopened

### Navigation

- React Navigation with a native stack navigator
- Unauthenticated users see Login and Signup screens
- Authenticated users see the Home screen
- Navigation state updates automatically when auth state changes

### Bonus: Password Visibility Toggle

- Both Login and Signup screens include an eye icon toggle on the password field
- An open eye means the password is currently hidden; tap to reveal
- An eye with a slash means the password is currently visible; tap to hide
- Implemented using a custom pure React Native component (no external icon library required)

---

## Troubleshooting

**Metro cache issues**

If the bundler behaves unexpectedly after changing dependencies, clear the cache:

```bash
npm start -- --reset-cache
```

**Android build fails with SDK error**

Open `android/local.properties` and confirm the `sdk.dir` path matches your Android SDK location. On macOS this is typically:

```
sdk.dir=/Users/<your-username>/Library/Android/sdk
```

**iOS pod install fails**

Try updating CocoaPods and re-installing:

```bash
sudo gem install cocoapods
cd ios && pod deintegrate && pod install
```

**AsyncStorage not found on Android**

If you see a native module error for AsyncStorage, make sure `npm install` completed successfully and rebuild the native app:

```bash
npm run android
```

---

## Notes

User data (name, email, password) is stored locally on the device using AsyncStorage. This is intended for demonstration purposes only. In a production application, authentication should be handled through a secure backend with proper password hashing and token-based sessions.

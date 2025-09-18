# Ibank App

## Overview

- This document will overview about estimation for [React Native Expo Practice](https://docs.google.com/document/d/1T3IKxoEhlscYWAWdNOWo9vQHzPjwsfqZ/edit). This practice will build a bank app.

### Design

- [IBank App](https://www.figma.com/design/rqf1k0khZ6jemrybgD27Ls/iBank---E-mobile-Banking?node-id=2-20347&p=f&t=URNyAnqyCPdvY9vJ-0)

### Editor

- Visual Studio Code

### Technical stack

- React Native
- Typescript
- React Query
- Storybook
- Jest
- Testing-library/react-native

## Target

- Improve performance
- Unit test coverage should be greater than 80%
- Apply security for practice
- Apply accessibility
- Storybook
- App link (ios & android)
- Deep link (Android only)

## Features

Build a Mobile application of banking app with features below:

- Splash & Get started screen
  - Show Get started screen one time in app life
- User management
  - Sign in
  - Sign up
  - Forgot password
  - Change password
- Home screen
  - Transfer
  - Card management
  - Transaction report
- Settings
  - Display app information
  - Push notification
  - Touch ID/Face ID

## Getting Started

To get started with this boilerplate, follow the instructions below.

### Prerequisites

Ensure sure you have completed the [React Native - Environment Setup](https://docs.expo.dev/tutorial/create-your-first-app/) instructions till "Creating a new application" step, before proceeding.

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://gitlab.asoft-python.com/kien.nguyen/ibank.git
   ```

2. **Checkout branch**

   ```bash
   git checkout feat/ibank-app
   ```

3. **Install dependencies:**

   ```bash
   yarn install
   ```

   **Additional step for iOS**

   ```bash
   npx pod-install
   ```

   - If you are having trouble with iOS, try to reinstall the dependencies by running:

     1. `cd ios` to navigate to the `ios` folder.

     2. `bundle install` to install **Bundler**
     3. `bundle exec pod install` to install the iOS dependencies managed by CocoaPods.

4. **Run the application:**

   ```bash
   yarn android
   # or
   yarn ios
   ```

## Features

- **Linting & Formatting:** ESLint and Prettier for code quality.
- **Testing:** Setup with Jest and React Native Testing Library.
- **Storybook:** Storybook configured.

## Folder Structure

```
ibank
├── android/               # Android-specific files
│   ├── app/
│   ├── build/
│   └── gradle/
├── app/                   # Expo Router app directory
│   ├── (auth)/           # Authentication screens group
│   │   ├── sign-in.tsx   # Sign in screen
│   │   ├── sign-up.tsx   # Sign up screen
│   │   ├── forgot-password.tsx # Forgot password screen
│   │   └── _layout.tsx   # Auth layout
│   ├── (tabs)/           # Main tab navigation
│   │   ├── home/         # Home tab
│   │   │   └── index.tsx # Home screen
│   │   ├── settings/     # Settings tab
│   │   │   ├── index.tsx # Settings main screen
│   │   │   ├── app-info.tsx # App information
│   │   │   ├── notifications.tsx # Push notifications
│   │   │   ├── biometric.tsx # Touch ID/Face ID settings
│   │   │   └── change-password.tsx # Change password
│   │   └── _layout.tsx   # Tabs layout
│   ├── transfer/         # Transfer screens
│   │   ├── index.tsx     # Transfer main screen
│   │   ├── confirm.tsx   # Transfer confirmation
│   │   └── success.tsx   # Transfer success
│   ├── transactions/     # Transaction report screens
│   │   ├── index.tsx     # Transaction report main
│   │   ├── filter.tsx    # Transaction filters
│   │   └── detail/[id].tsx # Transaction detail
│   ├── accounts/         # Account and cards screens
│   │   ├── index.tsx     # Account and cards main
│   │   ├── account/      # Account management
│   │   │   ├── index.tsx # Account details
│   │   │   └── [id].tsx  # Specific account detail
│   │   └── cards/        # Card management
│   │       ├── index.tsx # Card list
│   │       └── [id].tsx  # Card details
│   ├── onboarding/       # Onboarding screens
│   │   ├── splash.tsx    # Splash screen
│   │   └── get-started.tsx # Get started screen
│   ├── +not-found.tsx    # 404 screen
│   ├── _layout.tsx       # Root layout
│   └── index.tsx         # Initial redirect screen
├── assets/               # Static assets
│   ├── fonts/           # Custom fonts
│   └── images/          # Images and icons
├── components/          # Reusable UI components
│   ├── common/          # Common/shared components
│   │   ├── Button/
│   │   ├── Tab/
│   │   ├── Input/
│   │   ├── Heading/
│   │   ├── Link/
│   │   ├── Skeleton/
│   │   ├── LoadingIndicator/
│   │   └── Text/
│   ├── VirtualCard/
│   ├── SubHeader/
│   ├── Avatar/
│   ├── BottomTab/
│   ├── OtpVerificationTrigger/
│   ├── BiometricSetting/
│   ├── CardItem/
│   ├── CardList/
│   ├── TransactionItem/
│   └── TransactionList/
├── constants/           # App constants and configuration
├── hooks/              # Custom React hooks
├── interfaces/         # TypeScript interfaces and types
├── json-server-grocery/ # Local JSON server for development
├── mocks/              # Mock data for testing
├── patches/            # Package patches
├── scripts/            # Build and utility scripts
├── services/           # API services and HTTP clients
├── stores/             # State management (Zustand stores)
├── themes/             # Theme configuration (colors, typography, metrics)
├── types/              # Additional TypeScript types
├── utils/              # Utility functions
├── app.json            # Expo app configuration
├── babel.config.js     # Babel configuration
├── eslint.config.js    # ESLint configuration
├── expo-env.d.ts       # Expo TypeScript definitions
├── index.js            # App entry point
├── jest-setup.ts       # Jest setup
├── jest.config.js      # Jest configuration
├── lint-staged.config.js # Lint-staged configuration
├── metro.config.js     # Metro bundler configuration
├── package.json        # Project dependencies
├── test-utils.tsx      # Testing library utilities
└── tsconfig.json       # TypeScript configuration
```

## Usage

### Running on Android

```bash
react-native run-android
```

### Running on iOS

```bash
react-native run-ios
```

To run on specific simulator

```bash
react-native run-ios --simulator "iPhone 15 Pro"
```

### Open Storybook

- Open the Developer Menu: Once your app is running on the simulator or device, open the developer menu with following commands or shake on real device.
  - iOS: Press `Cmd` + `D`
  - Android: Press `Cmd` + `M` or `Ctrl` + `M`
- Select `Toggle Storybook`

### Environment

- Create an `.env` file in the root directory with environment values.

**Notes**: Run `npx pod-install` every when add/update new environment values to let iOS update the latest values.

### Unit test

- The project is configured with `@testing-library/react-native` for unit testing.
- A custom render function is set up in the `test-utils.tsx` file.
- If you add a new provider to the project, include it in the customRender function to make it available for unit tests.

### Debugging

- From React Native `v0.74.0` onwards, Flipper has been removed from the default React Native template. This change means that developers will need to adopt alternative tools for debugging and performance monitoring. Recommended alternatives include: [Reactotron](https://docs.infinite.red/reactotron/), [React Devtools](https://reactnative.dev/docs/react-devtools), [Native Debuggers](https://reactnative.dev/docs/native-debugging)

# TinyPal - AI-Powered Parenting Companion

A React Native mobile application that provides educational parenting content through interactive "Did You Know" facts and Flash Cards, enhanced with Tinu AI assistant.

## Features

- **Did You Know Screen**: Educational parenting facts and tips
- **Flash Card Screen**: Interactive learning cards for parents
- **Tinu AI Assistant**: Bottom sheet interface with AI-powered chat
- **Responsive Design**: Adapts to different screen sizes
- **API Integration**: Real-time data from TinyPal backend

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g @expo/cli`)
- **Expo Go app** on your mobile device (for testing)

## Installation & Setup

### 1. Navigate to Project Directory
```bash
cd C:\Users\HP\TinyPal
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm start
```

### 4. Run on Device/Simulator

#### For Android:
```bash
npm run android
```

#### For iOS:
```bash
npm run ios
```

#### For Web (for testing):
```bash
npm run web
```

## Project Location
The project is located at: **C:\Users\HP\TinyPal**

## Usage

### Navigation
- **Home Screen**: Choose between "Did You Know" and "Flash Cards"
- **Did You Know**: View educational parenting content
- **Flash Cards**: Study interactive learning cards
- **Ask Tinu**: Tap the "Ask Tinu" button to open the AI assistant

### Tinu AI Assistant
- **Bottom Sheet**: Swipe up or tap to open
- **Quick Chips**: Tap predefined options for quick interactions
- **Chat Input**: Type custom questions in the "Ask me anything..." field
- **Send**: Tap send button to submit your question

## Building for Production

### Generate APK (Android)
```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Configure EAS
eas build:configure

# Build APK
eas build --platform android --profile preview
```

## Troubleshooting

### Common Issues

1. **Metro bundler issues**:
   ```bash
   npx expo start --clear
   ```

2. **Node modules issues**:
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **Expo CLI not found**:
   ```bash
   npm install -g @expo/cli
   ```

### Device Testing
- Install **Expo Go** app on your device
- Scan the QR code from the terminal
- Ensure device and computer are on the same network

## Features Implemented

- ✅ Home screen with navigation
- ✅ Did You Know educational content
- ✅ Flash Cards for learning
- ✅ Tinu AI assistant bottom sheet
- ✅ Interactive chat interface
- ✅ Responsive layouts
- ✅ Loading states and error handling

## Technical Stack

- React Native with TypeScript
- Expo framework
- Component-based architecture
- Responsive design with Flexbox
- Modal bottom sheets
- API integration ready

---

**Note**: This application was built as a demonstration of React Native development skills for the TinyPal founding engineer intern position.
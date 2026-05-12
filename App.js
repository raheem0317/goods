/**
 * BroshallGoods - Goods Transport Record Management System
 * 
 * A premium React Native (Expo) mobile application for managing
 * transport records including challans, ledger entries, and bilties.
 * 
 * Architecture:
 * - Context API for state management (AppContext + ThemeContext)
 * - React Navigation for routing with auth flow
 * - Feature-based folder structure
 * - Reusable widget components
 * - Mock data for development (ready for backend integration)
 * 
 * @author BroshallGoods Team
 * @version 1.0.0
 */

import React from 'react';
import { StatusBar, LogBox } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from './src/context/ThemeContext';
import { AppProvider } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';

// Suppress non-critical warnings in dev
LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
]);

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <AppProvider>
          <StatusBar translucent backgroundColor="transparent" />
          <AppNavigator />
        </AppProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

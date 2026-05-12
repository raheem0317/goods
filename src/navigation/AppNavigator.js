/**
 * AppNavigator - Main navigation configuration
 * Uses React Navigation with stack navigator
 * Handles auth flow and main app screens
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

// Main Screens
import DashboardScreen from '../screens/dashboard/DashboardScreen';

// Challan Screens
import AddChallanScreen from '../screens/challan/AddChallanScreen';
import ShowChallanScreen from '../screens/challan/ShowChallanScreen';

// Ledger Screens
import AddLedgerScreen from '../screens/ledger/AddLedgerScreen';
import ShowLedgerScreen from '../screens/ledger/ShowLedgerScreen';

// Bilty Screens
import AddBiltyScreen from '../screens/bilty/AddBiltyScreen';
import ShowBiltyScreen from '../screens/bilty/ShowBiltyScreen';

const Stack = createStackNavigator();

// ── Auth Stack ─────────────────────────────────────────────────
const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      ...TransitionPresets.SlideFromRightIOS,
      cardStyle: { backgroundColor: 'transparent' },
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Signup" component={SignupScreen} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
  </Stack.Navigator>
);

// ── Main App Stack ─────────────────────────────────────────────
const MainStack = () => {
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        ...TransitionPresets.SlideFromRightIOS,
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="AddChallan" component={AddChallanScreen} />
      <Stack.Screen name="ShowChallan" component={ShowChallanScreen} />
      <Stack.Screen name="AddLedger" component={AddLedgerScreen} />
      <Stack.Screen name="ShowLedger" component={ShowLedgerScreen} />
      <Stack.Screen name="AddBilty" component={AddBiltyScreen} />
      <Stack.Screen name="ShowBilty" component={ShowBiltyScreen} />
    </Stack.Navigator>
  );
};

// ── Root Navigator ─────────────────────────────────────────────
const AppNavigator = () => {
  const { isAuthenticated } = useApp();
  const { colors } = useTheme();

  return (
    <NavigationContainer
      theme={{
        dark: false,
        colors: {
          primary: colors.primary,
          background: colors.background,
          card: colors.surface,
          text: colors.text,
          border: colors.border,
          notification: colors.accent,
        },
      }}
    >
      {isAuthenticated ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default AppNavigator;

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { colors } from '../theme';

// ─── Screens ──────────────────────────────────────────────────────────────────
import HomeScreen from '../screens/HomeScreen';

// Phase 1+ screens:
// import ProductDetailScreen from '../screens/ProductDetailScreen';
// import ScanScreen from '../screens/ScanScreen';
// import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Root navigation stack.
 *
 * Navigation structure will grow in Phase 1 to include bottom tab navigation,
 * modal screens, and auth-gated routes.
 */
export default function RootNavigator(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.navigation.header,
          },
          headerTintColor: colors.navigation.headerText,
          headerTitleStyle: {
            fontWeight: '600',
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: colors.background.primary,
          },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Food AI', headerShown: false }}
        />

        {/* Phase 1+ screens will be added here */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

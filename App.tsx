/**
 * Food AI — Root Application Component
 *
 * Wraps the application in the SafeAreaProvider and renders the
 * navigation tree. All future global providers (auth, theme context, etc.)
 * should be added here.
 */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';

export default function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <RootNavigator />
    </SafeAreaProvider>
  );
}

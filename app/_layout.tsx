import { Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { ErrorFallback } from '@/components/ui';
import { navigationTheme, useTheme } from '@/theme';

export { ErrorFallback as ErrorBoundary };

export default function RootLayout() {
  const { scheme } = useTheme();

  return (
    <ThemeProvider value={navigationTheme(scheme)}>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

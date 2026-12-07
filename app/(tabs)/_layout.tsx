import { Tabs } from 'expo-router/js-tabs';

import { useTheme } from '@/theme';

const TABS = [
  { name: 'index', title: 'Home' },
  { name: 'workout', title: 'Workout' },
  { name: 'exercises', title: 'Exercises' },
  { name: 'progress', title: 'Progress' },
  { name: 'profile', title: 'Profile' },
] as const;

export default function TabLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.border },
      }}
    >
      {TABS.map(({ name, title }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{ title, tabBarAccessibilityLabel: `Tab ${title}` }}
        />
      ))}
    </Tabs>
  );
}

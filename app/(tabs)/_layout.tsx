import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router/js-tabs';
import type { ComponentProps } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';

type IconName = 'home' | 'barbell' | 'list' | 'stats-chart' | 'person';

const TABS: readonly { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'Home', icon: 'home' },
  { name: 'workout', title: 'Workout', icon: 'barbell' },
  { name: 'exercises', title: 'Exercises', icon: 'list' },
  { name: 'progress', title: 'Progress', icon: 'stats-chart' },
  { name: 'profile', title: 'Profile', icon: 'person' },
];

// Mặc định thanh tab cao 49 và nhãn cỡ 10 không có lineHeight, nên trên web chân chữ bị cắt.
const TAB_BAR_HEIGHT = 60;
const ICON_SIZE = 24;

export default function TabLayout() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        // Ẩn thanh tab khi bàn phím mở: trên Android thanh tab bị đẩy lên trên bàn phím, chiếm chỗ của nội dung.
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          height: TAB_BAR_HEIGHT + insets.bottom,
        },
        tabBarLabelStyle: { fontSize: 12, lineHeight: 16, fontWeight: '500' },
      }}
    >
      {TABS.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            // Icon đặc khi đang chọn, outline khi không: không chỉ phân biệt bằng màu.
            tabBarIcon: ({ focused }) => {
              const iconName: ComponentProps<typeof Ionicons>['name'] = focused
                ? icon
                : `${icon}-outline`;
              return (
                <Ionicons
                  name={iconName}
                  size={ICON_SIZE}
                  color={focused ? colors.primary : colors.textMuted}
                  testID={`tab-icon-${iconName}`}
                />
              );
            },
          }}
        />
      ))}
    </Tabs>
  );
}

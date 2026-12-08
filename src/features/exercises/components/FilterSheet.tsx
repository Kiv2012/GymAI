import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, ThemedText } from '@/components/ui';
import { EQUIPMENT_LABELS, LEVEL_LABELS } from '@/lib/exercise-catalog';
import type { Equipment, Level } from '@/lib/exercise-catalog/schema';
import { spacing, useTheme } from '@/theme';

import { strings } from '../strings';

import { Chip } from './ChipRow';

// Lấy khoá từ bảng nhãn, không import giá trị từ schema.ts (giữ zod ngoài bundle app).
const EQUIPMENT = Object.keys(EQUIPMENT_LABELS) as Equipment[];
const LEVELS = Object.keys(LEVEL_LABELS) as Level[];

export type SheetFilters = {
  equipment: readonly Equipment[];
  levels: readonly Level[];
};

export type FilterSheetProps = {
  visible: boolean;
  initial: SheetFilters;
  onApply: (filters: SheetFilters) => void;
  onClose: () => void;
};

const toggle = <T,>(list: readonly T[], value: T): T[] =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

/** Bảng chọn nhiều dụng cụ và độ khó. Chỉ áp dụng khi bấm "Áp dụng" hoặc "Xoá". */
export function FilterSheet({ visible, initial, onApply, onClose }: FilterSheetProps) {
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      {/* Nội dung chỉ dựng khi mở, nên bản nháp luôn bắt đầu từ bộ lọc đang áp dụng. */}
      {visible && <SheetContent initial={initial} onApply={onApply} onClose={onClose} />}
    </Modal>
  );
}

function SheetContent({ initial, onApply, onClose }: Omit<FilterSheetProps, 'visible'>) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [draft, setDraft] = useState<SheetFilters>(initial);

  return (
    <View style={styles.backdrop}>
      {/* Chạm vùng tối thì đóng như nút "Đóng". Ẩn với trình đọc màn hình: đã có nút "Đóng". */}
      <Pressable
        testID="filter-backdrop"
        accessible={false}
        importantForAccessibility="no"
        onPress={onClose}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          styles.sheet,
          { backgroundColor: colors.background, paddingBottom: insets.bottom + spacing.md },
        ]}
      >
        <View style={styles.titleRow}>
          <ThemedText variant="subtitle" accessibilityRole="header">
            {strings.sheetTitle}
          </ThemedText>
          <TextButton label={strings.close} onPress={onClose} />
        </View>
        <ScrollView contentContainerStyle={styles.body}>
          <ThemedText style={styles.section}>{strings.equipment}</ThemedText>
          <View style={styles.wrap}>
            {EQUIPMENT.map((e) => (
              <Chip
                key={e}
                label={EQUIPMENT_LABELS[e].vi}
                selected={draft.equipment.includes(e)}
                onPress={() => setDraft((d) => ({ ...d, equipment: toggle(d.equipment, e) }))}
              />
            ))}
          </View>
          <ThemedText style={styles.section}>{strings.level}</ThemedText>
          <View style={styles.wrap}>
            {LEVELS.map((l) => (
              <Chip
                key={l}
                label={LEVEL_LABELS[l].vi}
                selected={draft.levels.includes(l)}
                onPress={() => setDraft((d) => ({ ...d, levels: toggle(d.levels, l) }))}
              />
            ))}
          </View>
        </ScrollView>
        <View style={styles.actions}>
          <TextButton
            label={strings.reset}
            onPress={() => onApply({ equipment: [], levels: [] })}
          />
          <Button label={strings.apply} onPress={() => onApply(draft)} />
        </View>
      </View>
    </View>
  );
}

function TextButton({ label, onPress }: { label: string; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.textButton, { opacity: pressed ? 0.6 : 1 }]}
    >
      <ThemedText style={[styles.textButtonLabel, { color: colors.primary }]}>{label}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  sheet: {
    maxHeight: '80%',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    gap: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  body: {
    gap: spacing.sm,
    paddingBottom: spacing.sm,
  },
  section: {
    fontWeight: '600',
    marginTop: spacing.sm,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textButton: {
    minHeight: 44,
    paddingHorizontal: spacing.sm,
    justifyContent: 'center',
  },
  textButtonLabel: {
    fontWeight: '600',
  },
});

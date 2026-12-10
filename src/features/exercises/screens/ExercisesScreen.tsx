import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Screen, ThemedText } from '@/components/ui';
import {
  getExercises,
  KIND_LABELS,
  MUSCLE_GROUP_LABELS,
  SUB_GROUP_LABELS,
  type Exercise,
} from '@/lib/exercise-catalog';
import type { ExerciseKind, MuscleGroup, SubGroup } from '@/lib/exercise-catalog/schema';
import { spacing } from '@/theme';

import { BodyMap } from '../components/BodyMap';
import { Chip, ChipRow, type ChipOption } from '../components/ChipRow';
import { ExerciseRow } from '../components/ExerciseRow';
import { FilterSheet } from '../components/FilterSheet';
import { SearchBar } from '../components/SearchBar';
import { ViewModeSwitch } from '../components/ViewModeSwitch';
import { filterRegions, filtersForRegion, type BodySide } from '../logic/bodyMap';
import {
  EMPTY_FILTERS,
  filterExercises,
  hasActiveFilters,
  type ExerciseFilters,
} from '../logic/filter';
import { buildSearchIndex } from '../logic/search';
import { subGroupsFor } from '../logic/subGroups';
import { strings } from '../strings';

// Dữ liệu tĩnh: chỉ mục tìm kiếm tính một lần khi nạp màn hình (YC-17).
const exercises = getExercises();
const searchIndex = buildSearchIndex(exercises);

// Lấy khoá từ bảng nhãn (cùng thứ tự với schema), không import giá trị từ schema.ts để zod
// không lọt vào bundle app.
const KINDS = Object.keys(KIND_LABELS) as ExerciseKind[];
const MUSCLE_GROUPS = Object.keys(MUSCLE_GROUP_LABELS) as MuscleGroup[];

const ALL = 'all' as const;
const kindOptions: ChipOption<ExerciseKind | typeof ALL>[] = [
  { key: ALL, label: strings.allKinds },
  ...KINDS.map((k) => ({ key: k, label: KIND_LABELS[k].vi })),
];
const groupOptions = MUSCLE_GROUPS.map((g) => ({ key: g, label: MUSCLE_GROUP_LABELS[g].vi }));

type ViewMode = 'list' | 'map';
const viewModeOptions = [
  { key: 'list', label: strings.viewModeList },
  { key: 'map', label: strings.viewModeMap },
] as const satisfies readonly { key: ViewMode; label: string }[];
const sideOptions = [
  { key: 'front', label: strings.sideFront },
  { key: 'back', label: strings.sideBack },
] as const satisfies readonly { key: BodySide; label: string }[];

/** Nhóm con có bài, trong phạm vi loại bài đang chọn (tránh chip dẫn tới 0 bài). */
function availableSubGroups(group: MuscleGroup | null, kind: ExerciseKind | null): SubGroup[] {
  if (group === null) return [];
  return subGroupsFor(group, kind === null ? exercises : exercises.filter((e) => e.kind === kind));
}

export function ExercisesScreen() {
  const router = useRouter();
  const [filters, setFilters] = useState<ExerciseFilters>(EMPTY_FILTERS);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  // Mặt đang xem không giữ lại giữa hai lần mở Bản đồ: mở lại luôn là mặt trước (YC-18).
  const [side, setSide] = useState<BodySide>('front');
  const update = (patch: Partial<ExerciseFilters>) => setFilters((f) => ({ ...f, ...patch }));

  const results = filterExercises(exercises, searchIndex, filters);
  const subGroups = availableSubGroups(filters.group, filters.kind);
  const subGroupOptions: ChipOption<SubGroup | typeof ALL>[] = [
    { key: ALL, label: strings.allSubGroups },
    ...subGroups.map((s) => ({ key: s, label: SUB_GROUP_LABELS[s].vi })),
  ];

  const openExercise = (exercise: Exercise) =>
    router.push({ pathname: '/exercise/[id]', params: { id: exercise.id } });

  const filterChips = (
    <View style={styles.chips}>
      <ChipRow
        label={strings.kindRow}
        options={kindOptions}
        isSelected={(k) => (filters.kind ?? ALL) === k}
        onSelect={(k) => {
          const kind = k === ALL ? null : k;
          // Nhóm con đang chọn không còn bài ở loại mới thì về "Toàn bộ".
          const keep =
            filters.subGroup !== null &&
            availableSubGroups(filters.group, kind).includes(filters.subGroup);
          update({ kind, subGroup: keep ? filters.subGroup : null });
        }}
      />
      <ChipRow
        label={strings.groupRow}
        options={groupOptions}
        isSelected={(g) => filters.group === g}
        // Đổi nhóm (hay bỏ chọn) thì nhóm con về "Toàn bộ".
        onSelect={(g) => update({ group: filters.group === g ? null : g, subGroup: null })}
      />
      {subGroups.length > 0 && (
        <ChipRow
          label={strings.subGroupRow}
          options={subGroupOptions}
          isSelected={(s) => (filters.subGroup ?? ALL) === s}
          onSelect={(s) => update({ subGroup: s === ALL ? null : s })}
        />
      )}
      <View style={styles.toggles}>
        <Chip
          label={strings.compound}
          selected={filters.compoundOnly}
          onPress={() => update({ compoundOnly: !filters.compoundOnly })}
        />
        <Chip
          label={strings.filterButton(filters.equipment.length + filters.levels.length)}
          selected={filters.equipment.length + filters.levels.length > 0}
          onPress={() => setSheetOpen(true)}
        />
      </View>
    </View>
  );

  return (
    <Screen>
      <View style={styles.header}>
        <ThemedText variant="title" accessibilityRole="header">
          {strings.title}
        </ThemedText>
        <View style={styles.countRow}>
          <ThemedText muted accessibilityLiveRegion="polite">
            {strings.count(results.length)}
          </ThemedText>
          {hasActiveFilters(filters) && (
            <Chip label={strings.clearFilters} onPress={() => setFilters(EMPTY_FILTERS)} />
          )}
        </View>
        <ViewModeSwitch
          label={strings.viewModeRow}
          options={viewModeOptions}
          value={viewMode}
          onChange={(mode) => {
            setViewMode(mode);
            if (mode === 'map') setSide('front');
          }}
        />
        {viewMode === 'list' && (
          <SearchBar
            label={strings.searchLabel}
            placeholder={strings.searchPlaceholder}
            value={filters.query}
            onChangeText={(query) => update({ query })}
          />
        )}
      </View>
      {viewMode === 'map' ? (
        /* Cuộn được: hình cao 400dp × scale, trên máy 360×640 thì phần dưới hình và dòng gợi ý
           sẽ nằm ngoài màn hình nếu không cuộn (xem "Lệch kế hoạch", nhiệm vụ 8). */
        <ScrollView testID="body-map-area" contentContainerStyle={styles.map}>
          <ViewModeSwitch
            label={strings.sideRow}
            options={sideOptions}
            value={side}
            onChange={setSide}
          />
          <BodyMap
            side={side}
            regions={filterRegions(filters, side)}
            scale={1.2}
            // BodyMap chỉ gọi lại với vùng ứng được nhóm cơ: vùng bị khoá nó đã chặn
            // (bất biến có test trong bodyMap.test.ts và BodyMapComponent.test.tsx).
            onRegionPress={(slug, pressedSide) => {
              setFilters(filtersForRegion(filters, slug, pressedSide, exercises));
              setViewMode('list');
            }}
          />
          <ThemedText muted style={styles.hint}>
            {strings.bodyMapHint}
          </ThemedText>
        </ScrollView>
      ) : (
        /* Hàng chip cuộn theo danh sách để khi bàn phím mở vẫn còn chỗ xem kết quả; ô tìm đứng yên
           ngoài danh sách nên không mất focus khi danh sách dựng lại. */
        <FlashList
          testID="exercise-list"
          data={results}
          ListHeaderComponent={filterChips}
          keyExtractor={(e) => e.id}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => <ExerciseRow exercise={item} onPress={openExercise} />}
          ListEmptyComponent={
            <ThemedText muted style={styles.empty}>
              {strings.empty}
            </ThemedText>
          }
        />
      )}
      <FilterSheet
        visible={sheetOpen}
        initial={{ equipment: filters.equipment, levels: filters.levels }}
        onApply={(sheet) => {
          update(sheet);
          setSheetOpen(false);
        }}
        onClose={() => setSheetOpen(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  chips: {
    gap: spacing.sm,
    paddingBottom: spacing.sm,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // Bằng chiều cao chip "Xoá lọc", để header không giật khi chip hiện hay ẩn.
    minHeight: 48,
  },
  toggles: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  empty: {
    paddingVertical: spacing.lg,
    textAlign: 'center',
  },
  map: {
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  hint: {
    textAlign: 'center',
    paddingHorizontal: spacing.md,
  },
});

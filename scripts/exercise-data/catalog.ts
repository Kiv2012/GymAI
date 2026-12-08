// Ghép danh mục bài tập từ dữ liệu thô, quy tắc FitTrack, bài viết tay, bài bổ sung và bản dịch.
import {
  exerciseCatalogSchema,
  type Exercise,
  type ExerciseCatalog,
} from '../../src/lib/exercise-catalog/schema.ts';
import { equipmentOf, groupsOf, kindOf, levelOf, mechanicOf, subGroupsOf } from './classify.ts';
import { CURATED } from './curated.ts';
import { describeExercise } from './describe.ts';
import { EXTRA_EXERCISES } from './extras.ts';
import { breathingOf, mistakesOf, safetyOf } from './guidance.ts';
import { recommendationOf } from './recommend.ts';
import { SOURCE, type RawExercise } from './source.ts';

/** Bản dịch tiếng Việt các bước: id bài → danh sách bước, cùng thứ tự và số lượng với bản gốc. */
export type StepsVi = ReadonlyMap<string, readonly string[]>;

function enrich(raw: RawExercise, stepsVi: StepsVi): Exercise {
  const curated = CURATED[raw.id] ?? {};
  const kind = kindOf(raw.category);
  const groups = curated.groups ?? groupsOf(raw);
  const name = curated.name ?? raw.name;
  const equipment = equipmentOf(raw.equipment);
  const guidanceInput = { ...raw, kind, groups };

  let steps = curated.steps;
  if (!steps) {
    // Nguồn có vài bước là chuỗi rỗng: bỏ đi; bản dịch đếm theo các bước còn lại.
    const instructions = raw.instructions.filter((s) => s.trim());
    if (instructions.length === 0) {
      throw new Error(`Bài ${raw.id}: nguồn không có bước nào, cần viết bước trong curated.ts.`);
    }
    const vi = stepsVi.get(raw.id);
    if (!vi) throw new Error(`Bài ${raw.id} chưa có bản dịch các bước.`);
    if (vi.length !== instructions.length) {
      throw new Error(
        `Bài ${raw.id}: bản dịch có ${vi.length} bước, bản gốc có ${instructions.length} bước.`,
      );
    }
    steps = instructions.map((en, i) => ({ text: { en, vi: vi[i] ?? '' } }));
  }

  const breathing = curated.breathing ?? breathingOf(kind);
  return {
    id: raw.id,
    name,
    kind,
    category: raw.category,
    groups,
    subGroups: subGroupsOf({
      name,
      kind,
      force: raw.force,
      groups,
      primaryMuscles: raw.primaryMuscles,
    }),
    primaryMuscles: [...raw.primaryMuscles],
    secondaryMuscles: [...raw.secondaryMuscles],
    equipment,
    ...(curated.equipmentLabel ? { equipmentLabel: curated.equipmentLabel } : {}),
    level: levelOf(raw.level),
    mechanic: mechanicOf(raw.mechanic),
    force: raw.force,
    description:
      curated.description ??
      describeExercise({
        kind,
        level: levelOf(raw.level),
        mechanic: raw.mechanic,
        equipment: curated.equipmentLabel?.en ?? equipment,
        primaryMuscles: raw.primaryMuscles,
        secondaryMuscles: raw.secondaryMuscles,
      }),
    steps,
    mistakes: curated.mistakes ?? mistakesOf(guidanceInput),
    safety: curated.safety ?? safetyOf(guidanceInput),
    ...(breathing ? { breathing } : {}),
    recommendation: recommendationOf(
      { kind, category: raw.category, force: raw.force, mechanic: raw.mechanic },
      curated.recommendation,
    ),
  };
}

/** Sắp theo tên (locale cố định để kết quả không phụ thuộc máy), trùng tên thì theo id. */
function byName(a: Exercise, b: Exercise): number {
  return a.name.localeCompare(b.name, 'en') || a.id.localeCompare(b.id, 'en');
}

/** Kiểm schema; lỗi thì báo id bài và đường dẫn trường. */
export function validateCatalog(candidate: ExerciseCatalog): ExerciseCatalog {
  const result = exerciseCatalogSchema.safeParse(candidate);
  if (result.success) return candidate;
  const messages = result.error.issues.slice(0, 20).map((issue) => {
    const [first, index, ...rest] = issue.path;
    if (first === 'exercises' && typeof index === 'number') {
      const id = candidate.exercises[index]?.id ?? `#${index}`;
      return `${id}: ${rest.join('.')} (${issue.message})`;
    }
    return `${issue.path.join('.')} (${issue.message})`;
  });
  const more = result.error.issues.length - messages.length;
  if (more > 0) messages.push(`… và ${more} lỗi khác`);
  throw new Error(`Danh mục sai schema:\n${messages.join('\n')}`);
}

export function buildCatalog(raw: readonly RawExercise[], stepsVi: StepsVi): ExerciseCatalog {
  const exercises = [...raw.map((r) => enrich(r, stepsVi)), ...EXTRA_EXERCISES].sort(byName);
  return validateCatalog({
    schemaVersion: 1,
    source: { name: SOURCE.name, url: SOURCE.url, license: SOURCE.license, commit: SOURCE.commit },
    exercises,
  });
}

/** JSON ổn định: thứ tự khoá theo lúc tạo, thụt 2 dấu cách, kết thúc bằng xuống dòng. */
export function serializeCatalog(catalog: ExerciseCatalog): string {
  return `${JSON.stringify(catalog, null, 2)}\n`;
}

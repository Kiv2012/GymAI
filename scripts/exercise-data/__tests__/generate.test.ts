/**
 * @jest-environment node
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { generateCatalogFile } from '../generate.ts';

const zottman = {
  id: 'Zottman_Curl',
  name: 'Zottman Curl',
  force: 'pull',
  level: 'intermediate',
  mechanic: 'isolation',
  equipment: 'dumbbell',
  primaryMuscles: ['biceps'],
  secondaryMuscles: ['forearms'],
  instructions: ['Stand up.', 'Curl the weights.'],
  category: 'strength',
  images: ['Zottman_Curl/0.jpg'],
};
const body = JSON.stringify([zottman]);
const sha256 = createHash('sha256').update(body).digest('hex');
const fetch = () => Promise.resolve({ ok: true, status: 200, text: () => Promise.resolve(body) });

function setup(vi: string[] = ['Đứng thẳng.', 'Cuốn tạ lên.']) {
  const dir = mkdtempSync(join(tmpdir(), 'sinh-du-lieu-'));
  const translationsDir = join(dir, 'vi');
  mkdirSync(translationsDir);
  writeFileSync(
    join(translationsDir, 'lo-01.json'),
    JSON.stringify({ Zottman_Curl: { en: zottman.instructions, vi } }),
  );
  return { translationsDir, outFile: join(dir, 'exercises.json') };
}

describe('generateCatalogFile', () => {
  it('tải nguồn, ghép bản dịch, ghi file danh mục và báo số bài', async () => {
    const paths = setup();
    const count = await generateCatalogFile({ fetch, expectedSha256: sha256, ...paths });
    const written = JSON.parse(readFileSync(paths.outFile, 'utf8'));
    expect(count).toBe(1 + 13);
    expect(written.exercises).toHaveLength(count);
    expect(written.source.license).toBe('Unlicense');
    const steps = written.exercises.find((e: { id: string }) => e.id === 'Zottman_Curl').steps;
    expect(steps[1].text).toEqual({ en: 'Curl the weights.', vi: 'Cuốn tạ lên.' });
  });

  it('chạy hai lần cho file giống hệt từng byte', async () => {
    const paths = setup();
    await generateCatalogFile({ fetch, expectedSha256: sha256, ...paths });
    const first = readFileSync(paths.outFile);
    await generateCatalogFile({ fetch, expectedSha256: sha256, ...paths });
    expect(readFileSync(paths.outFile).equals(first)).toBe(true);
  });

  it('SHA-256 không khớp thì báo lỗi và giữ nguyên file cũ', async () => {
    const paths = setup();
    writeFileSync(paths.outFile, 'cũ');
    await expect(
      generateCatalogFile({ fetch, expectedSha256: '0'.repeat(64), ...paths }),
    ).rejects.toThrow('SHA-256 không khớp');
    expect(readFileSync(paths.outFile, 'utf8')).toBe('cũ');
  });

  it('bản dịch lệch số bước thì báo lỗi và giữ nguyên file cũ', async () => {
    const paths = setup(['Đứng thẳng.']);
    writeFileSync(paths.outFile, 'cũ');
    await expect(generateCatalogFile({ fetch, expectedSha256: sha256, ...paths })).rejects.toThrow(
      'lo-01.json, Zottman_Curl: bản dịch có 1 bước, bản gốc có 2 bước',
    );
    expect(readFileSync(paths.outFile, 'utf8')).toBe('cũ');
  });

  it('bài nguồn chưa có bản dịch thì báo toàn bộ danh sách bài thiếu', async () => {
    const paths = setup();
    writeFileSync(join(paths.translationsDir, 'lo-01.json'), '{}');
    await expect(generateCatalogFile({ fetch, expectedSha256: sha256, ...paths })).rejects.toThrow(
      '1 bài chưa có bản dịch các bước: Zottman_Curl',
    );
  });

  it('bài nguồn không có bước nào thì báo cần viết bước trong curated.ts, không báo thiếu bản dịch', async () => {
    const paths = setup();
    const emptyBody = JSON.stringify([
      zottman,
      { ...zottman, id: 'Empty_Probe', instructions: [''] },
    ]);
    const emptySha = createHash('sha256').update(emptyBody).digest('hex');
    const emptyFetch = () =>
      Promise.resolve({ ok: true, status: 200, text: () => Promise.resolve(emptyBody) });
    await expect(
      generateCatalogFile({ fetch: emptyFetch, expectedSha256: emptySha, ...paths }),
    ).rejects.toThrow('1 bài nguồn không có bước nào, cần viết bước trong curated.ts: Empty_Probe');
  });

  it('đổi tên file lỗi thì không bỏ lại file .tmp', async () => {
    const paths = setup();
    // outFile là một thư mục: ghi file tạm được nhưng đổi tên đè lên thư mục thì lỗi.
    mkdirSync(paths.outFile);
    await expect(
      generateCatalogFile({ fetch, expectedSha256: sha256, ...paths }),
    ).rejects.toThrow();
    expect(existsSync(`${paths.outFile}.tmp`)).toBe(false);
  });
});

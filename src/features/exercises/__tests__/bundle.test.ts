/* eslint-disable @typescript-eslint/no-require-imports -- phải require trong isolateModules để nạp lại module sau khi mock zod */
// Màn hình thư viện nằm trong bundle app: không được kéo zod (chỉ dùng ở script và test) vào lúc chạy.
describe('màn thư viện bài tập', () => {
  it.each([
    ['ExercisesScreen', () => require('../screens/ExercisesScreen')],
    ['ExerciseDetailScreen', () => require('../screens/ExerciseDetailScreen')],
  ])('nạp %s mà không nạp zod', (_name, load) => {
    jest.isolateModules(() => {
      jest.doMock('zod', () => {
        throw new Error('zod bị nạp lúc chạy');
      });
      expect(load).not.toThrow();
    });
  });
});

// Bản đồ cơ phải chạy offline (YC-22): hình là SVG đóng trong thư viện, không tải gì qua mạng.
// react-native-svg CÓ một nhánh gọi fetch, nhưng chỉ trong SvgUri/SvgFromUri (nạp SVG từ URL).
// Test này chặn việc lỡ dùng những API đó.
describe('bản đồ cơ chạy offline (YC-22)', () => {
  const fs = require('node:fs') as typeof import('node:fs');
  const path = require('node:path') as typeof import('node:path');

  const sources = [
    'components/BodyMap.tsx',
    'components/ViewModeSwitch.tsx',
    'components/detail/MuscleMap.tsx',
    'logic/bodyMap.ts',
    'screens/ExercisesScreen.tsx',
    'screens/ExerciseDetailScreen.tsx',
  ];

  it.each(sources)('%s không gọi mạng và không dùng API nạp SVG từ URL', (file) => {
    const code = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
    const forbidden =
      /\b(fetch|XMLHttpRequest|WebSocket|SvgUri|SvgCssUri|SvgFromUri)\b|https?:\/\//;
    expect({ file, match: forbidden.exec(code)?.[0] ?? null }).toEqual({ file, match: null });
  });

  it('mục "Vùng cơ" và bản đồ chỉ dựng Body của thư viện, không nạp gì khác từ react-native-svg', () => {
    const code = fs.readFileSync(path.join(__dirname, '..', 'components/BodyMap.tsx'), 'utf8');
    expect(code).toContain("from 'react-native-body-highlighter'");
    expect(code).not.toContain("from 'react-native-svg'");
  });
});

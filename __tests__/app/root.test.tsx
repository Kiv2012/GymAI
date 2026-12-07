import { renderRouter, screen } from 'expo-router/testing-library';

describe('app gốc', () => {
  it('mở "/" thì render được màn hình đầu tiên', async () => {
    await renderRouter('./app', { initialUrl: '/' });

    expect(screen.getByText('GymAI')).toBeOnTheScreen();
  });
});

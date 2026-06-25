import { defineConfig, devices } from '@playwright/test';
import { TEST_PORT, TEST_BASE_URL } from './tests/constants';

export default defineConfig({
  testDir: './tests/e2e',
  // Healer 연습용 "의도적으로 깨진" 테스트는 별도 디렉터리(tests/healer-practice)에 있어
  // testDir 범위 밖이라 기본 실행에서 제외된다. testDir 을 넓혀도 안전하도록 명시적으로도 격리한다.
  // (연습 실행: npm run test:healer)
  testIgnore: ['**/healer-practice/**'],
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  // Next dev 서버는 라우트를 요청 시점에 컴파일하므로 cold-compile 여유를 둔다.
  timeout: 90 * 1000,
  // 테스트 시작 전 각 라우트를 미리 호출해 dev 서버 컴파일을 워밍업한다.
  globalSetup: './tests/globalSetup.ts',
  use: {
    baseURL: TEST_BASE_URL,
    trace: 'on-first-retry',
    navigationTimeout: 60 * 1000,
    actionTimeout: 30 * 1000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    // Playwright 가 전용 포트로 자체 dev 서버를 띄우고 소유한다.
    // reuseExistingServer:false 로 두어 외부에서 떠 있는 다른 앱을 재사용하지 않는다.
    command: `next dev -p ${TEST_PORT}`,
    url: TEST_BASE_URL,
    reuseExistingServer: false,
    timeout: 120 * 1000,
  },
});

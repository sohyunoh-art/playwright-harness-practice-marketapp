import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config';

/**
 * Healer 연습 전용 설정.
 * 메인 설정을 그대로 재사용하되 testDir 을 healer-practice 로 바꾸고
 * retries 를 0 으로 두어 "의도적으로 깨진" 테스트가 빠르게 실패하도록 한다.
 * 실행: npm run test:healer
 */
export default defineConfig({
  ...baseConfig,
  testDir: './tests/healer-practice',
  testIgnore: [],
  retries: 0,
});

/**
 * E2E 하네스 전용 포트 (단일 소스).
 * playwright.config.ts 와 globalSetup.ts 가 함께 참조해 포트 불일치(drift)를 방지한다.
 * 기본 next dev(3000)와 분리해 사용자의 다른 로컬 앱과 충돌하지 않도록 격리한다.
 */
export const TEST_PORT = Number(process.env.TEST_PORT ?? 3100);
export const TEST_BASE_URL = `http://localhost:${TEST_PORT}`;

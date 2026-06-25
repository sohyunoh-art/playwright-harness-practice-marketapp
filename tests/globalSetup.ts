import { TEST_BASE_URL } from './constants';

/**
 * Next dev 서버는 라우트를 요청 시점에 컴파일한다. 병렬 워커가 동시에 cold-compile 를
 * 트리거하면 첫 요청이 지연되어 플래키해지므로, 테스트 시작 전에 각 라우트를 한 번씩
 * 미리 호출해 컴파일을 워밍업한다.
 */
async function globalSetup() {
  const routes = [
    '/login',
    '/products',
    '/products/prod_001',
    '/cart',
    '/checkout',
  ];

  for (const route of routes) {
    try {
      await fetch(`${TEST_BASE_URL}${route}`);
    } catch {
      // 서버가 아직 준비 중일 수 있다. webServer 준비는 Playwright 가 보장하므로 무시.
    }
  }
}

export default globalSetup;

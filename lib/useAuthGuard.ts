'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { isAuthenticated } from './auth';

/**
 * 보호된 페이지에서 사용. 미인증 시 /login?redirect=<현재경로> 로 보낸다.
 * @returns 인증 확인이 끝났고 인증된 상태이면 true
 */
export function useAuthGuard(currentPath: string): boolean {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace(`/login?redirect=${encodeURIComponent(currentPath)}`);
      return;
    }
    setReady(true);
  }, [router, currentPath]);

  return ready;
}

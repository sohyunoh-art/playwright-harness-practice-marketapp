'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import * as styles from './Header.css';

export function Header() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const [mounted, setMounted] = useState(false);

  // zustand persist 는 클라이언트에서만 hydrate 되므로 SSR mismatch 방지
  useEffect(() => {
    setMounted(true);
  }, []);

  const count = mounted
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  return (
    <header className={styles.header}>
      <button
        type="button"
        className={styles.logo}
        data-testid="header-logo"
        onClick={() => router.push('/products')}
      >
        🛒 마켓
      </button>
      <button
        type="button"
        className={styles.cartButton}
        data-testid="header-cart-button"
        onClick={() => router.push('/cart')}
      >
        장바구니
        <span className={styles.badge}>{count}</span>
      </button>
    </header>
  );
}

export default Header;

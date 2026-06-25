'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/Button';
import { CartItem } from '@/components/CartItem';
import { useAuthGuard } from '@/lib/useAuthGuard';
import { useCartStore } from '@/store/cartStore';
import productsData from '@/data/products.json';
import type { Product } from '@/types';
import * as styles from './cart.css';

const products = productsData as Product[];

export default function CartPage() {
  const router = useRouter();
  const ready = useAuthGuard('/cart');
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice);

  if (!ready) return null;

  const total = totalPrice();

  return (
    <div className={styles.container} data-testid="cart-container">
      <h1 className={styles.title}>장바구니</h1>
      {items.length === 0 ? (
        <p className={styles.empty} data-testid="cart-empty-message">
          장바구니가 비어 있습니다.
        </p>
      ) : (
        <>
          <div className={styles.list}>
            {items.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <CartItem
                  key={item.productId}
                  item={item}
                  product={product}
                />
              );
            })}
          </div>
          <div className={styles.footer}>
            <span className={styles.total} data-testid="cart-total-price">
              {total.toLocaleString()}원
            </span>
            <Button
              size="lg"
              data-testid="cart-checkout-button"
              onClick={() => router.push('/checkout')}
            >
              결제하기
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

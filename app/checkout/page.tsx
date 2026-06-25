'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { Button } from '@/components/Button';
import { useAuthGuard } from '@/lib/useAuthGuard';
import { getSession } from '@/lib/auth';
import { saveOrder } from '@/lib/orders';
import { useCartStore } from '@/store/cartStore';
import * as styles from './checkout.css';

export default function CheckoutPage() {
  const router = useRouter();
  const ready = useAuthGuard('/checkout');
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice);
  const clearCart = useCartStore((state) => state.clearCart);

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  if (!ready) return null;

  const total = totalPrice();
  const isValid =
    name.trim() !== '' && address.trim() !== '' && phone.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    const session = getSession();
    const orderId = uuidv4();
    saveOrder({
      id: orderId,
      userId: session ? session.userId : 'guest',
      items,
      totalPrice: total,
      shippingInfo: { name, address, phone },
      createdAt: new Date().toISOString(),
    });
    clearCart();
    router.push(`/order/${orderId}`);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>결제</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          이름
          <input
            className={styles.input}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            data-testid="checkout-name-input"
          />
        </label>
        <label className={styles.label}>
          주소
          <input
            className={styles.input}
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            data-testid="checkout-address-input"
          />
        </label>
        <label className={styles.label}>
          연락처
          <input
            className={styles.input}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            data-testid="checkout-phone-input"
          />
        </label>
        <div className={styles.summary}>
          <span>총 결제금액</span>
          <span>{total.toLocaleString()}원</span>
        </div>
        <Button
          type="submit"
          size="lg"
          disabled={!isValid}
          data-testid="checkout-submit-button"
        >
          주문 확인
        </Button>
      </form>
    </div>
  );
}

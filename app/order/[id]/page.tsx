'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useAuthGuard } from '@/lib/useAuthGuard';
import { getOrder } from '@/lib/orders';
import type { Order } from '@/types';
import * as styles from './order.css';

export default function OrderPage() {
  const params = useParams<{ id: string }>();
  const ready = useAuthGuard(`/order/${params.id}`);
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (ready) {
      setOrder(getOrder(params.id));
    }
  }, [ready, params.id]);

  if (!ready) return null;

  return (
    <div className={styles.container}>
      <p className={styles.message} data-testid="order-confirm-message">
        주문이 완료되었습니다!
      </p>
      <div className={styles.row}>
        <span className={styles.muted}>주문 번호</span>
        <span data-testid="order-id-display">{params.id}</span>
      </div>
      <div className={styles.row}>
        <span className={styles.muted}>결제 금액</span>
        <span className={styles.total} data-testid="order-total-price">
          {order ? `${order.totalPrice.toLocaleString()}원` : '-'}
        </span>
      </div>
    </div>
  );
}

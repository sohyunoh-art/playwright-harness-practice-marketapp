'use client';

import type { Order } from '@/types';

const ORDER_PREFIX = 'order:';

export function saveOrder(order: Order): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(
    `${ORDER_PREFIX}${order.id}`,
    JSON.stringify(order),
  );
}

export function getOrder(id: string): Order | null {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem(`${ORDER_PREFIX}${id}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Order;
  } catch {
    return null;
  }
}

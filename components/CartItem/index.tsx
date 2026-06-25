'use client';

import { Button } from '@/components/Button';
import { useCartStore } from '@/store/cartStore';
import type { CartItem as CartItemType, Product } from '@/types';
import * as styles from './CartItem.css';

type CartItemProps = {
  item: CartItemType;
  product: Product;
};

export function CartItem({ item, product }: CartItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const handleQuantityChange = (value: string) => {
    const qty = Number.parseInt(value, 10);
    if (Number.isNaN(qty)) return;
    updateQuantity(product.id, Math.max(1, qty));
  };

  return (
    <div
      className={styles.item}
      data-testid="cart-item"
      data-product-id={product.id}
    >
      <div className={styles.info}>
        <span className={styles.name}>{product.name}</span>
        <span className={styles.price}>
          {product.price.toLocaleString()}원
        </span>
      </div>
      <input
        className={styles.quantityInput}
        type="number"
        min={1}
        value={item.quantity}
        onChange={(e) => handleQuantityChange(e.target.value)}
        data-testid="cart-item-quantity-input"
      />
      <span className={styles.lineTotal}>
        {(product.price * item.quantity).toLocaleString()}원
      </span>
      <Button
        variant="danger"
        size="sm"
        data-testid="cart-item-remove-button"
        onClick={() => removeItem(product.id)}
      >
        삭제
      </Button>
    </div>
  );
}

export default CartItem;

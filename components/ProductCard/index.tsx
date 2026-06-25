'use client';

import Link from 'next/link';
import { Button } from '@/components/Button';
import { useCartStore } from '@/store/cartStore';
import type { Product } from '@/types';
import * as styles from './ProductCard.css';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div
      className={styles.card}
      data-testid="product-card"
      data-product-id={product.id}
    >
      <Link href={`/products/${product.id}`} className={styles.link}>
        <div className={styles.thumb}>{product.name}</div>
      </Link>
      <span className={styles.category}>{product.category}</span>
      <Link href={`/products/${product.id}`} className={styles.link}>
        <span className={styles.name}>{product.name}</span>
      </Link>
      <span className={styles.price}>{product.price.toLocaleString()}원</span>
      <Button
        data-testid="product-card-add-button"
        onClick={() => addItem(product.id)}
      >
        담기
      </Button>
    </div>
  );
}

export default ProductCard;

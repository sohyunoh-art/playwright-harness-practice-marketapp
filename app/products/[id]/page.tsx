'use client';

import { useParams } from 'next/navigation';
import { Button } from '@/components/Button';
import { useCartStore } from '@/store/cartStore';
import productsData from '@/data/products.json';
import type { Product } from '@/types';
import * as styles from './detail.css';

const products = productsData as Product[];

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const addItem = useCartStore((state) => state.addItem);
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return <p className={styles.notFound}>상품을 찾을 수 없습니다.</p>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.thumb}>{product.name}</div>
      <h1 className={styles.name} data-testid="product-detail-name">
        {product.name}
      </h1>
      <p className={styles.price} data-testid="product-detail-price">
        {product.price.toLocaleString()}원
      </p>
      <p className={styles.stock} data-testid="product-detail-stock">
        재고 {product.stock}개
      </p>
      <p className={styles.description}>{product.description}</p>
      <Button
        size="lg"
        data-testid="product-detail-add-button"
        onClick={() => addItem(product.id)}
      >
        장바구니에 담기
      </Button>
    </div>
  );
}

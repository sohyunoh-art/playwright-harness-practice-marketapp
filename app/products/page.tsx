'use client';

import { useMemo, useState } from 'react';
import { ProductCard } from '@/components/ProductCard';
import productsData from '@/data/products.json';
import type { Product } from '@/types';
import * as styles from './products.css';

const products = productsData as Product[];
const categories = Array.from(new Set(products.map((p) => p.category)));

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesCategory = category === '' || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <input
          className={styles.input}
          type="text"
          placeholder="상품 이름 검색"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-testid="product-search-input"
        />
        <select
          className={styles.select}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          data-testid="product-category-filter"
        >
          <option value="">전체 카테고리</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.grid} data-testid="product-list-container">
        {filtered.length === 0 ? (
          <p className={styles.empty} data-testid="product-search-empty">
            검색 결과가 없습니다.
          </p>
        ) : (
          filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </div>
  );
}

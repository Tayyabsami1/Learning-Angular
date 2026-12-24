import { Injectable } from '@angular/core';
import type { CartItem } from '@domain/entities';
import type { CartRepository } from '@domain/repositories';

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false;
  const { product, quantity } = value as CartItem;
  return (
    !!product &&
    Number.isSafeInteger(product.id) &&
    product.id > 0 &&
    typeof product.name === 'string' &&
    typeof product.thumbnailUrl === 'string' &&
    Number.isSafeInteger(product.priceInCents) &&
    product.priceInCents >= 0 &&
    Number.isSafeInteger(product.stock) &&
    Number.isSafeInteger(quantity) &&
    quantity > 0 &&
    quantity <= product.stock
  );
}

@Injectable()
export class LocalCartRepository implements CartRepository {
  private readonly key = 'marigold.cart.v1';

  load(): readonly CartItem[] {
    try {
      const data: unknown = JSON.parse(localStorage.getItem(this.key) ?? '[]');
      if (!Array.isArray(data)) return [];
      const items = data.filter(isCartItem);
      return [...new Map(items.map((item) => [item.product.id, item])).values()];
    } catch {
      return [];
    }
  }

  save(items: readonly CartItem[]): void {
    try {
      if (items.length) {
        localStorage.setItem(this.key, JSON.stringify(items));
      } else {
        localStorage.removeItem(this.key);
      }
    } catch {
      // Keep the in-memory bag usable when browser storage is unavailable.
    }
  }
}

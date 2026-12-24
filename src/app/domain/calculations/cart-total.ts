import type { CartItem } from '@domain/entities';

export function cartTotalInCents(items: readonly CartItem[]): number {
  return items.reduce((sum, item) => sum + item.product.priceInCents * item.quantity, 0);
}

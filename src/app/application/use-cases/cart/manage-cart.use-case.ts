import type { CartItem, CartProduct } from '@domain/entities';
import type { CartRepository } from '@domain/repositories';

export class ManageCartUseCase {
  constructor(private readonly repository: CartRepository) {}

  load(): readonly CartItem[] {
    return this.repository.load();
  }

  setQuantity(
    items: readonly CartItem[],
    product: CartProduct,
    quantity: number
  ): readonly CartItem[] {
    if (!Number.isSafeInteger(quantity) || quantity < 0 || quantity > product.stock) return items;

    const existing = items.find((item) => item.product.id === product.id);
    if (quantity === 0) return this.save(items.filter((item) => item !== existing));

    const updated = { product, quantity };
    return this.save(
      existing ? items.map((item) => (item === existing ? updated : item)) : [...items, updated]
    );
  }

  clear(): readonly CartItem[] {
    return this.save([]);
  }

  private save(items: readonly CartItem[]): readonly CartItem[] {
    this.repository.save(items);
    return items;
  }
}

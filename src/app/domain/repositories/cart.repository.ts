import type { CartItem } from '@domain/entities';

export abstract class CartRepository {
  abstract load(): readonly CartItem[];
  abstract save(items: readonly CartItem[]): void;
}

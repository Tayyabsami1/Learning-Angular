import { cartTotalInCents } from './cart-total';
import { item, product } from '../../testing/fixtures';

describe('cartTotalInCents', () => {
  it('returns zero for an empty bag', () => expect(cartTotalInCents([])).toBe(0));
  it('sums quantities across distinct products in cents', () => {
    expect(
      cartTotalInCents([
        { ...item, quantity: 2 },
        { product: { ...product, id: 8, priceInCents: 101 }, quantity: 1 }
      ])
    ).toBe(4099);
  });
});

import type { CartItem, GuestOrder, Product } from '@domain/entities';

export const product: Product = {
  id: 7,
  name: 'Tote',
  priceInCents: 1999,
  stock: 2,
  thumbnailUrl: 'bloom.svg',
  imageUrls: ['bloom.svg'],
  description: 'Canvas'
};
export const item: CartItem = { product, quantity: 1 };
export const order: GuestOrder = {
  customer: { fullName: 'Demo Buyer', email: 'buyer@example.com' },
  shipping: { address: '1 Sample Lane', city: 'Boston', postalCode: '02108', country: 'US' },
  items: [item]
};

import { toProduct } from './product.mapper';
import { product } from '../../testing/fixtures';

describe('toProduct', () => {
  it('maps API names, rounds decimal prices and copies the gallery', () => {
    const dto = {
      id: 7,
      title: 'Tote',
      description: 'Canvas',
      price: 19.99,
      stock: 2,
      thumbnail: 'bloom.svg',
      images: ['bloom.svg']
    };
    const mapped = toProduct(dto);
    expect(mapped).toEqual(product);
    expect(mapped.imageUrls).not.toBe(dto.images);
  });
});

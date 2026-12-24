import { item } from '../../testing/fixtures';
import { LocalCartRepository } from './local-cart.repository';

describe('LocalCartRepository', () => {
  const repo = new LocalCartRepository();

  it('skips malformed and overstocked rows and deduplicates IDs', () => {
    spyOn(Storage.prototype, 'getItem').and.returnValue(
      JSON.stringify([item, null, {}, item, { ...item, quantity: 3 }])
    );
    expect(repo.load()).toEqual([item]);
  });
  it('recovers from corrupted JSON', () => {
    spyOn(Storage.prototype, 'getItem').and.returnValue('{');
    expect(repo.load()).toEqual([]);
  });
  it('tolerates unavailable storage', () => {
    spyOn(Storage.prototype, 'setItem').and.throwError('blocked');
    expect(() => repo.save([item])).not.toThrow();
  });
  it('removes the storage entry when cleared', () => {
    const remove = spyOn(Storage.prototype, 'removeItem');
    repo.save([]);
    expect(remove).toHaveBeenCalledWith('marigold.cart.v1');
  });
});

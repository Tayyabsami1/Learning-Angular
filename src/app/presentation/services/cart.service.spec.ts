import { TestBed } from '@angular/core/testing';
import { ManageCartUseCase } from '@application/use-cases/cart';
import type { CartRepository } from '@domain/repositories';
import { item, product } from '../../testing/fixtures';
import { CartService } from './cart.service';

describe('CartService', () => {
  let cart: CartService;
  let repo: jasmine.SpyObj<CartRepository>;
  beforeEach(() => {
    repo = jasmine.createSpyObj<CartRepository>('cart', ['load', 'save']);
    repo.load.and.returnValue([item]);
    TestBed.configureTestingModule({
      providers: [{ provide: ManageCartUseCase, useValue: new ManageCartUseCase(repo) }]
    });
    cart = TestBed.inject(CartService);
  });
  it('restores saved quantities and updates count and subtotal when adding', () => {
    expect(cart.count()).toBe(1);
    cart.add(product);
    expect(cart.items().length).toBe(1);
    expect(cart.quantityFor(7)).toBe(2);
    expect(cart.totalInCents()).toBe(3998);
    expect(repo.save).toHaveBeenCalledWith(cart.items());
  });
  it('rejects quantities above stock and sold-out products', () => {
    cart.add(product);
    cart.add(product);
    cart.add({ ...product, id: 8, stock: 0 });
    expect(cart.count()).toBe(2);
    expect(repo.save).toHaveBeenCalledTimes(1);
  });
  it('keeps quantity at one until explicit removal', () => {
    cart.add(product);
    cart.decrease(cart.items()[0]);
    cart.decrease(cart.items()[0]);
    expect(cart.count()).toBe(1);
    cart.remove(cart.items()[0]);
    expect(cart.totalInCents()).toBe(0);
  });
  it('removes only the selected item', () => {
    cart.add({ ...product, id: 8 });
    cart.remove(item);
    expect(cart.quantityFor(7)).toBe(0);
    expect(cart.quantityFor(8)).toBe(1);
  });
  it('persists a cleared bag', () => {
    cart.clear();
    expect(cart.items()).toEqual([]);
    expect(repo.save).toHaveBeenCalledWith([]);
  });
});

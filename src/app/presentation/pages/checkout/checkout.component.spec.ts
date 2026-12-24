import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Subject } from 'rxjs';
import { ManageCartUseCase } from '@application/use-cases/cart';
import { PlaceOrderUseCase } from '@application/use-cases/checkout';
import type { OrderConfirmation } from '@domain/entities';
import type { OrderRepository } from '@domain/repositories';
import { CartService } from '@presentation/services';
import { item, order } from '../../../testing/fixtures';
import { CheckoutComponent } from './checkout.component';

describe('Guest checkout', () => {
  let fixture: ComponentFixture<CheckoutComponent>;
  let root: HTMLElement;
  let cart: CartService;
  let orders: jasmine.SpyObj<OrderRepository>;
  let response: Subject<OrderConfirmation>;

  beforeEach(() => {
    response = new Subject<OrderConfirmation>();
    orders = jasmine.createSpyObj<OrderRepository>('orders', ['submit']);
    orders.submit.and.returnValue(response);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: ManageCartUseCase,
          useValue: new ManageCartUseCase({ load: () => [item], save: () => undefined })
        },
        { provide: PlaceOrderUseCase, useValue: new PlaceOrderUseCase(orders) }
      ]
    });
    cart = TestBed.inject(CartService);
    fixture = TestBed.createComponent(CheckoutComponent);
    root = fixture.nativeElement;
    fixture.detectChanges();
  });

  function fill(values = { ...order.customer, ...order.shipping }) {
    for (const [id, value] of Object.entries(values)) {
      const input = root.querySelector<HTMLInputElement>('#' + id)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    }
    fixture.detectChanges();
  }

  function submit() {
    root.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    fixture.detectChanges();
  }

  it('shows all required fields on empty submission', () => {
    submit();
    expect(root.querySelectorAll('input[aria-invalid=true]').length).toBe(6);
    expect(orders.submit).not.toHaveBeenCalled();
  });

  it('rejects whitespace and malformed email', () => {
    fill({ ...order.customer, ...order.shipping, city: '  ', email: 'invalid' });
    submit();
    expect(root.querySelector('#city-error')).not.toBeNull();
    expect(root.querySelector('#email-error')).not.toBeNull();
    expect(orders.submit).not.toHaveBeenCalled();
  });

  it('submits once and clears only after confirmation', () => {
    fill();
    submit();
    submit();
    expect(orders.submit).toHaveBeenCalledOnceWith(order);
    expect(cart.count()).toBe(1);
    response.next({ reference: 'MG-123', totalInCents: 1999 });
    response.complete();
    fixture.detectChanges();
    expect(root.textContent).toContain('MG-123');
    expect(cart.count()).toBe(0);
  });

  it('keeps the form and bag after a failure', () => {
    fill();
    submit();
    response.error(new Error('offline'));
    fixture.detectChanges();
    expect(root.querySelector('[role=alert]')).not.toBeNull();
    expect(root.querySelector<HTMLInputElement>('#email')?.value).toBe(order.customer.email);
    expect(root.querySelector<HTMLButtonElement>('button[type=submit]')?.disabled).toBeFalse();
    expect(cart.count()).toBe(1);
  });

  it('hides the form for an empty bag', () => {
    cart.clear();
    fixture.detectChanges();
    expect(root.querySelector('form')).toBeNull();
    expect(root.textContent).toContain('Your bag is empty');
  });
});

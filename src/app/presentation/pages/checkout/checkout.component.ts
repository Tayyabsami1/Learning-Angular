import { CurrencyPipe } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { PlaceOrderUseCase } from '@application/use-cases/checkout';
import type { OrderConfirmation } from '@domain/entities';
import { CartService } from '@presentation/services';

import { ProductImageDirective } from '@presentation/directives';

@Component({
  selector: 'app-checkout',
  imports: [ProductImageDirective, CurrencyPipe, ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  private readonly builder = inject(FormBuilder).nonNullable;
  private readonly placeOrder = inject(PlaceOrderUseCase);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly cart = inject(CartService);

  protected readonly submitting = signal(false);
  protected readonly failed = signal(false);
  protected readonly confirmation = signal<OrderConfirmation | null>(null);

  private readonly requiredText = [Validators.required, Validators.pattern(/\S/)];
  protected readonly form = this.builder.group({
    customer: this.builder.group({
      fullName: ['', this.requiredText],
      email: ['', [Validators.required, Validators.email]]
    }),
    shipping: this.builder.group({
      address: ['', this.requiredText],
      city: ['', this.requiredText],
      postalCode: ['', this.requiredText],
      country: ['', this.requiredText]
    })
  });

  protected readonly shippingFields = [
    { key: 'address', label: 'Street address', autocomplete: 'street-address' },
    { key: 'city', label: 'City', autocomplete: 'address-level2' },
    { key: 'postalCode', label: 'Postal code', autocomplete: 'postal-code' },
    { key: 'country', label: 'Country', autocomplete: 'country-name' }
  ] as const;

  protected submit(element: HTMLFormElement): void {
    if (this.submitting() || !this.cart.items().length) return;

    this.failed.set(false);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      element.querySelector<HTMLInputElement>('input.ng-invalid')?.focus();
      return;
    }

    this.submitting.set(true);
    const order = { ...this.form.getRawValue(), items: this.cart.items() };
    this.placeOrder
      .execute(order)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.submitting.set(false))
      )
      .subscribe({
        next: (receipt) => {
          this.confirmation.set(receipt);
          this.form.reset();
          this.cart.clear();
        },
        error: () => this.failed.set(true)
      });
  }
}

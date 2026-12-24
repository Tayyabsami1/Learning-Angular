import type { CartItem } from './cart-item';

export interface Customer {
  readonly fullName: string;
  readonly email: string;
}

export interface ShippingAddress {
  readonly address: string;
  readonly city: string;
  readonly postalCode: string;
  readonly country: string;
}

export interface GuestOrder {
  readonly customer: Customer;
  readonly shipping: ShippingAddress;
  readonly items: readonly CartItem[];
}

export interface OrderConfirmation {
  readonly reference: string;
  readonly totalInCents: number;
}

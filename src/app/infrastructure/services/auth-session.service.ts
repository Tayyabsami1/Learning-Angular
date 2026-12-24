import { Injectable, signal } from '@angular/core';
import type { Account } from '@domain/entities';

@Injectable({ providedIn: 'root' })
export class AuthSession {
  readonly accessToken = signal<string | null>(null);
  private readonly current = signal<Account | null>(null);
  readonly account = this.current.asReadonly();

  start(account: Account): void {
    this.current.set(account);
  }

  logout(): void {
    this.current.set(null);
    this.accessToken.set(null);
  }
}

import { Injectable } from '@angular/core';
import type { Account, Credentials, Registration } from '@domain/entities';
import type { AuthRepository } from '@domain/repositories';

interface DemoAccount extends Account {
  readonly salt: string;
  readonly verifier: string;
}

// Practice accounts only. Browser storage cannot enforce authorization.
@Injectable()
export class LocalAuthRepository implements AuthRepository {
  private readonly prefix = 'marigold.demo-account.v1.';

  async signup({ firstName, username, password }: Registration): Promise<Account | null> {
    const key = this.prefix + username;
    const salt = crypto.randomUUID();
    const verifier = await this.derive(password, salt);
    if (localStorage.getItem(key) !== null) return null;

    const account: DemoAccount = { username, firstName, salt, verifier };
    localStorage.setItem(key, JSON.stringify(account));
    return { username, firstName };
  }

  async login({ username, password }: Credentials): Promise<Account | null> {
    const stored = localStorage.getItem(this.prefix + username);
    if (!stored) return null;

    const account: DemoAccount = JSON.parse(stored);
    if (account.username !== username || typeof account.firstName !== 'string') return null;
    const verifier = await this.derive(password, account.salt);
    return verifier === account.verifier ? { username, firstName: account.firstName } : null;
  }

  private async derive(password: string, salt: string): Promise<string> {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, [
      'deriveBits'
    ]);
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 600_000 },
      key,
      256
    );
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
  }
}

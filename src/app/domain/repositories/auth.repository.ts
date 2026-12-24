import type { Account, Credentials, Registration } from '@domain/entities';

export abstract class AuthRepository {
  abstract login(credentials: Credentials): Promise<Account | null>;
  abstract signup(registration: Registration): Promise<Account | null>;
}

import type { Credentials, Registration } from '@domain/entities';
import type { AuthRepository } from '@domain/repositories';

export class AuthenticateUseCase {
  constructor(private readonly repository: AuthRepository) {}

  login(credentials: Credentials) {
    return this.repository.login({
      ...credentials,
      username: credentials.username.trim().toLowerCase()
    });
  }

  signup(registration: Registration) {
    return this.repository.signup({
      ...registration,
      firstName: registration.firstName.trim(),
      username: registration.username.trim().toLowerCase()
    });
  }
}

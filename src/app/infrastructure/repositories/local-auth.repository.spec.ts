import { AuthenticateUseCase } from '@application/use-cases/auth';
import { AuthSession } from '@infrastructure/services';
import { LocalAuthRepository } from './local-auth.repository';

describe('Demo accounts', () => {
  const registration = { firstName: '  Kim ', username: ' Demo_1 ', password: 'example-only' };
  const account = { firstName: 'Kim', username: 'demo_1' };
  const auth = new AuthenticateUseCase(new LocalAuthRepository());
  let storage: Map<string, string>;

  beforeEach(() => {
    storage = new Map();
    spyOn(Storage.prototype, 'getItem').and.callFake((key) => storage.get(key) ?? null);
    spyOn(Storage.prototype, 'setItem').and.callFake((key, value) => {
      storage.set(key, value);
    });
  });

  it('normalizes names, stores no plaintext password and allows signing back in', async () => {
    expect(await auth.signup(registration)).toEqual(account);
    expect([...storage.values()].join()).not.toContain(registration.password);
    expect(await auth.login({ username: 'DEMO_1', password: registration.password })).toEqual(
      account
    );
  });
  it('rejects duplicate usernames and wrong passwords', async () => {
    await auth.signup(registration);
    expect(await auth.signup({ ...registration, username: 'demo_1' })).toBeNull();
    expect(await auth.login({ username: 'demo_1', password: 'incorrect' })).toBeNull();
  });
  it('clears the current session on logout', () => {
    const session = new AuthSession();
    session.start(account);
    expect(session.account()).toEqual(account);
    session.logout();
    expect(session.account()).toBeNull();
  });
});

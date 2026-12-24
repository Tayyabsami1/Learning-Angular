import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthenticateUseCase } from '@application/use-cases/auth';
import { AuthSession } from '@infrastructure/services';

@Component({
  selector: 'app-auth',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './auth.component.html'
})
export class AuthComponent {
  private readonly auth = inject(AuthenticateUseCase);
  private readonly router = inject(Router);
  private active = true;
  protected readonly session = inject(AuthSession);
  protected readonly signup = inject(ActivatedRoute).snapshot.routeConfig?.path === 'signup';
  protected readonly busy = signal(false);
  protected readonly error = signal('');

  protected readonly form = inject(FormBuilder).nonNullable.group({
    firstName: ['', this.signup ? [Validators.required, Validators.pattern(/\S/)] : []],
    username: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9_]{3,32}$/)]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmation: ['', this.signup ? [Validators.required] : []]
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.active = false;
    });
  }

  protected async submit(): Promise<void> {
    if (this.busy()) return;
    this.error.set('');
    this.form.markAllAsTouched();
    const { firstName, username, password, confirmation } = this.form.getRawValue();
    if (this.form.invalid || (this.signup && password !== confirmation)) return;

    this.busy.set(true);
    try {
      const account = this.signup
        ? await this.auth.signup({ firstName, username, password })
        : await this.auth.login({ username, password });
      if (!this.active) return;

      if (!account) {
        this.error.set(this.signup ? 'That username is taken.' : 'Incorrect username or password.');
        return;
      }

      this.form.reset();
      this.session.start(account);
      void this.router.navigateByUrl('/products', { replaceUrl: true });
    } catch {
      this.error.set(
        'Unable to access demo accounts. Use localhost or HTTPS and allow browser storage.'
      );
    } finally {
      this.busy.set(false);
    }
  }
}

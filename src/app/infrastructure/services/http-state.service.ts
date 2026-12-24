import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class HttpState {
  private readonly pending = signal(0);
  readonly isLoading = computed(() => this.pending() > 0);
  readonly errorMessage = signal<string | null>(null);

  startRequest(): void {
    this.pending.update((count) => count + 1);
  }

  finishRequest(): void {
    this.pending.update((count) => count - 1);
  }
}

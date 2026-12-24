import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-preview',
  imports: [RouterLink],
  template: `
    <section class="shop-container rounded-card bg-lilac/50 px-6 py-20 text-center">
      <img class="mx-auto mb-6" src="bloom.svg" width="48" height="48" alt="" />
      <h1 class="text-5xl">{{ page['heading'] }}</h1>
      <p class="mx-auto my-6 max-w-lg text-muted">{{ page['description'] }}</p>
      <a class="btn" routerLink="/products">Browse products</a>
      @if (page['link']) {
        <a class="mt-5 block underline underline-offset-4" [routerLink]="page['link']">{{
          page['label']
        }}</a>
      }
    </section>
  `
})
export class PreviewComponent {
  protected readonly page = inject(ActivatedRoute).snapshot.data;
}

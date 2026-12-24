import { Component, computed, input, signal } from '@angular/core';
import type { Product } from '@domain/entities';

@Component({
  selector: 'app-product-gallery',
  templateUrl: './product-gallery.component.html',
  host: { class: 'block min-w-0' }
})
export class ProductGalleryComponent {
  readonly product = input.required<Product>();
  protected readonly selected = signal<string | null>(null);
  private readonly failed = signal<readonly string[]>([]);

  protected readonly images = computed(() => {
    const { imageUrls, thumbnailUrl } = this.product();
    const available = (url: string) => url && !this.failed().includes(url);
    const urls = [...new Set(imageUrls)].filter(available);
    return urls.length || !available(thumbnailUrl) ? urls : [thumbnailUrl];
  });

  protected readonly activeImage = computed(() => {
    const selected = this.selected();
    return selected && this.images().includes(selected) ? selected : this.images()[0];
  });

  protected imageFailed(url: string): void {
    this.failed.update((urls) => [...urls, url]);
  }
}

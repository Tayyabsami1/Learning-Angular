import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: 'img[appProductImage]',
  host: { '(error)': 'showFallback()' }
})
export class ProductImageDirective {
  private readonly image = inject(ElementRef<HTMLImageElement>).nativeElement;

  protected showFallback(): void {
    if (this.image.getAttribute('src') !== 'bloom.svg') {
      this.image.src = 'bloom.svg';
      this.image.alt = 'Product image unavailable';
    }
  }
}

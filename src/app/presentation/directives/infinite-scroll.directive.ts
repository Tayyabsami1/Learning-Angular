import { DestroyRef, Directive, ElementRef, inject, output } from '@angular/core';

@Directive({
  selector: '[appInfiniteScroll]'
})
export class InfiniteScrollDirective {
  readonly nearEnd = output<void>();

  constructor() {
    if (typeof IntersectionObserver === 'undefined') return;

    const element = inject(ElementRef<HTMLElement>).nativeElement;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && element.isConnected) this.nearEnd.emit();
      },
      { rootMargin: '0px 0px 300px' }
    );

    observer.observe(element);
    inject(DestroyRef).onDestroy(() => observer.disconnect());
  }
}

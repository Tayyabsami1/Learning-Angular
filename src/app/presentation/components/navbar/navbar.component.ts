import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthSession } from '@infrastructure/services';

import { CartService } from '@presentation/services';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  private readonly drawer = viewChild<ElementRef<HTMLDialogElement>>('menu');
  protected readonly count = inject(CartService).count;
  protected readonly token = inject(AuthSession).accessToken;
  protected readonly links = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Products' },
    { path: '/our-story', label: 'Our story' }
  ];

  constructor() {
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event instanceof NavigationStart) this.drawer()?.nativeElement.close();
      });
  }
}

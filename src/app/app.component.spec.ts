import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';
import { appConfig } from './app.config';

describe('Storefront routing', () => {
  for (const [path, heading] of [
    ['/our-story', 'Our story'],
    ['/does-not-exist', 'Page not found'],
    ['/signup', 'Create an account'],
    ['/login', 'Welcome back']
  ]) {
    it('renders ' + path + ' inside the main layout', async () => {
      TestBed.configureTestingModule({ providers: [...appConfig.providers] });
      const fixture = TestBed.createComponent(AppComponent);
      fixture.detectChanges();
      await TestBed.inject(Router).navigateByUrl(path);
      fixture.detectChanges();
      const root: HTMLElement = fixture.nativeElement;
      expect(root.querySelector('app-navbar')).not.toBeNull();
      expect(root.querySelector('main h1')?.textContent).toContain(heading);
    });
  }
});

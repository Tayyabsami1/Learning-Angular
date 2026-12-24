import { Routes } from '@angular/router';
import { MainLayoutComponent } from '@presentation/layouts';

const preview = () => import('@presentation/pages/preview').then((page) => page.PreviewComponent);
const auth = () => import('@presentation/pages/auth').then((page) => page.AuthComponent);

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Marigold | Home',
        loadComponent: () => import('@presentation/pages/home').then((page) => page.HomeComponent)
      },
      {
        path: 'products',
        title: 'Products | Marigold',
        loadComponent: () =>
          import('@presentation/pages/products').then((page) => page.ProductsComponent)
      },
      {
        path: 'products/:id',
        title: 'Product details | Marigold',
        loadComponent: () =>
          import('@presentation/pages/product-details').then((page) => page.ProductDetailsComponent)
      },
      {
        path: 'our-story',
        title: 'Our story | Marigold',
        loadComponent: preview,
        data: {
          heading: 'Our story',
          description:
            'Marigold started with a love of small details. For our first collection, we paired a plum handbag with a striped scarf and tortoiseshell sunglasses. Three pieces to take from a morning coffee to a late lunch.'
        }
      },
      {
        path: 'login',
        title: 'Log in | Marigold',
        loadComponent: auth
      },
      {
        path: 'signup',
        title: 'Sign up | Marigold',
        loadComponent: auth
      },
      {
        path: 'register',
        redirectTo: 'signup',
        pathMatch: 'full'
      },
      {
        path: 'cart',
        title: 'Shopping bag | Marigold',
        loadComponent: () => import('@presentation/pages/cart').then((page) => page.CartComponent)
      },
      {
        path: 'checkout',
        title: 'Guest checkout | Marigold',
        loadComponent: () =>
          import('@presentation/pages/checkout').then((page) => page.CheckoutComponent)
      },
      {
        path: '**',
        title: 'Page not found | Marigold',
        loadComponent: preview,
        data: {
          heading: 'Page not found',
          description: 'We couldn’t find that page.',
          link: '/',
          label: 'Back home'
        }
      }
    ]
  }
];

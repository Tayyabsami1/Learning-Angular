import { Routes } from '@angular/router';
import { authGuard } from '@presentation/guards';
import { MainLayoutComponent } from '@presentation/layouts';

const preview = () => import('@presentation/pages/preview').then((page) => page.PreviewComponent);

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
        path: 'cart',
        title: 'Shopping bag | Marigold',
        loadComponent: preview,
        data: {
          heading: 'Your bag is empty',
          description:
            'Our first collection is open for previews. Shopping starts when the store opens.'
        }
      },
      {
        path: 'login',
        title: 'Sign in | Marigold',
        loadComponent: preview,
        data: {
          heading: 'Sign in',
          description:
            'Sign-in opens at launch. You can explore the collection without an account.',
          link: '/register',
          label: 'Create an account'
        }
      },
      {
        path: 'register',
        title: 'Register | Marigold',
        loadComponent: preview,
        data: {
          heading: 'Create an account',
          description: 'Registration opens when the store launches.',
          link: '/login',
          label: 'Sign in'
        }
      },
      {
        path: '',
        canActivateChild: [authGuard],
        children: [
          {
            path: 'profile',
            title: 'Profile | Marigold',
            loadComponent: preview,
            data: {
              heading: 'Your profile',
              description: 'Account settings will be available at launch.'
            }
          },
          {
            path: 'checkout',
            title: 'Checkout | Marigold',
            loadComponent: preview,
            data: {
              heading: 'Checkout',
              description: 'Checkout opens when the collection launches.'
            }
          },
          {
            path: 'orders',
            title: 'Orders | Marigold',
            loadComponent: preview,
            data: { heading: 'Your orders', description: 'Orders will appear here after checkout.' }
          },
          {
            path: 'orders/:id',
            title: 'Order details | Marigold',
            loadComponent: preview,
            data: {
              heading: 'Order details',
              description: 'Order details are unavailable during the preview.',
              link: '/orders',
              label: 'All orders'
            }
          }
        ]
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

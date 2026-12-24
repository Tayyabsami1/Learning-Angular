import { Routes } from '@angular/router';
import { MainLayoutComponent } from '@presentation/layouts';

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
      }
    ]
  }
];

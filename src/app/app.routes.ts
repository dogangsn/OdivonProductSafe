import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { DEFAULT_SEO, SeoData } from './core/seo/seo';
import { PRODUCT_NAVIGATION } from './domain/domain-navigation';

const seo = (data: SeoData) => ({ seo: data });

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/landing/landing-page').then((m) => m.LandingPage),
    data: seo(DEFAULT_SEO),
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/auth-page').then((m) => m.AuthPage),
    data: {
      mode: 'login',
      ...seo({
        title: 'Giriş Yap | Odivon ProductSafe',
        description:
          'Odivon ProductSafe hesabınıza giriş yapın; ürün güvenliği dosyalarınıza, risk kayıtlarınıza ve tedarikçi kanıtlarınıza erişin.',
        index: true,
      }),
    },
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/auth-page').then((m) => m.AuthPage),
    data: {
      mode: 'register',
      ...seo({
        title: 'Ücretsiz Deneyin | Odivon ProductSafe',
        description:
          'Kredi kartı gerekmeden 14 gün ücretsiz deneyin. AB GPSR 2023/988 ürün güvenliği, risk kaydı ve geri çağırma süreçlerinizi dijitalleştirin.',
        index: true,
      }),
    },
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/app-shell').then((m) => m.AppShell),
    children: [
      {
        path: 'overview',
        loadComponent: () =>
          import('./features/workspace/workspace-page').then((m) => m.WorkspacePage),
        data: { view: 'overview' },
      },
      ...PRODUCT_NAVIGATION.map((item) => ({
        path: item.path,
        loadComponent: () =>
          import('./features/workspace/workspace-page').then((m) => m.WorkspacePage),
        data: { view: 'domain', section: item.key },
      })),
      {
        path: 'activity',
        loadComponent: () =>
          import('./features/workspace/workspace-page').then((m) => m.WorkspacePage),
        data: { view: 'activity' },
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/workspace/workspace-page').then((m) => m.WorkspacePage),
        data: { view: 'settings' },
      },
    ],
  },
  { path: '**', redirectTo: '' },
];

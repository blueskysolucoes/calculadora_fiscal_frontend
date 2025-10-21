import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { DefaultLayout } from './components/default-layout/default-layout';

export const routes: Routes = [{
    path: '',
    component: DefaultLayout,   // Layout com header + sidebar
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
      { path: 'admin', loadComponent: () => import('./pages/admin/admin').then(m => m.Admin) },
      { path: 'aliquotas', loadComponent: () => import('./pages/aliquotas/aliquotas').then(m => m.Aliquotas) },
      { path: 'anexos', loadComponent: () => import('./pages/anexos/anexos').then(m => m.Anexos) },
      { path: 'empresas', loadComponent: () => import('./pages/empresas/empresas').then(m => m.Empresas) },
      { path: 'notas', loadComponent: () => import('./pages/notas/notas').then(m => m.Notas) },
      { path: 'regimes-tributarios', loadComponent: () => import('./pages/regimes-tributarios/regimes-tributarios').then(m => m.RegimesTributarios) },
      { path: 'usuarios', loadComponent: () => import('./pages/usuarios/usuarios').then(m => m.Usuarios) },
    ],
  },
  {
    path: 'login',
    component: Login // Layout sem header e sidebar
  },
  { path: '**', redirectTo: 'home' }
];
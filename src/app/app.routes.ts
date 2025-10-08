import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./pages/register/register').then(m => m.RegisterComponent) },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent),
    children: [
      { path: 'inicio', loadComponent: () => import('./pages/dashboard/inicio').then(m => m.InicioComponent) },
      { path: 'vehiculos', loadComponent: () => import('./pages/vehiculos/vehiculos').then(m => m.VehiculosComponent) },
      { path: 'conductores', loadComponent: () => import('./pages/conductores/conductores').then(m => m.ConductoresComponent) },
      { path: 'pedidos', loadComponent: () => import('./pages/pedidos/pedidos').then(m => m.PedidosComponent) },
      { path: 'rutas', loadComponent: () => import('./pages/rutas/rutas').then(m => m.RutasComponent) },
      { path: 'reportes', loadComponent: () => import('./pages/reportes/reportes').then(m => m.ReportesComponent) }
    ]
  }
];

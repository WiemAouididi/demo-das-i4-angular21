import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Orders } from './orders/orders';

export const adminRoutes: Routes = [
  { path: 'dashboard', component: Dashboard },
  { path: 'orders', component: Orders },
];

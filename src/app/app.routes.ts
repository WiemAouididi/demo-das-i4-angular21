import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Server } from './server/server';
import { Servers } from './servers/servers';
import { ServerDetail } from './server-detail/server-detail';
import { NotFound } from './not-found/not-found';
import { Users } from './users/users';
import { Activity } from './users/activity/activity';
import { Settings } from './users/settings/settings';
import { Profile } from './profile/profile';
import { User } from './user/user';
import { AddUser } from './add-user/add-user';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'server', component: Server },
  { path: 'servers', component: Servers },
  { path: 'server-detail', component: ServerDetail },
  {
    path: 'users',
    component: Users,
    children: [
      { path: 'activity', component: Activity },
      { path: 'settings', component: Settings },
    ],
  },
  {
    path: 'profile',
    component: Profile,
    data: { title: 'Les données envoyées à partir du fichier de configuration' },
  },
  { path: 'user/:id1/:name1', component: User },
  { path: 'contact', loadComponent: () => import('./contact/contact').then((c) => c.Contact) },
  { path: 'admin', loadChildren: () => import('./admin/admin.routes').then((a) => a.adminRoutes) },
  { path: 'add-user', component: AddUser },
  { path: '**', component: NotFound },
];

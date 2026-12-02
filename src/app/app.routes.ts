import { Routes } from '@angular/router';
import{ Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { TaskComponent } from './pages/task/task';
import { authGuard } from './guards/auth-guard';
import { Home } from './pages/home/home';
import { Cart } from './pages/cart/cart';
import { CatalogoComponent } from './pages/catalogo/catalogo';

export const routes: Routes = [
  {
    path: 'productos',
    component: CatalogoComponent,
    data: { categoria: 'TODOS', titulo: 'Todos los productos' },
  },
  {
    path: 'moldes',
    component: CatalogoComponent,
    data: { categoria: 'MOLDES', titulo: 'Moldes' },
  },
  {
    path: 'munecos',
    component: CatalogoComponent,
    data: { categoria: 'MUNECOS', titulo: 'Munecos' },
  },
  {
    path: 'kits',
    component: CatalogoComponent,
    data: { categoria: 'KITS', titulo: 'Kits' },
  },
  {
    path: 'accesorios',
    component: CatalogoComponent,
    data: { categoria: 'ACCESORIOS', titulo: 'Accesorios' },
  },
  {
    path: 'tutoriales',
    component: CatalogoComponent,
    data: { categoria: 'TUTORIALES', titulo: 'Tutoriales' },
  },

    {path: ``,
    redirectTo: `home`,
    pathMatch:'full'
    },
    {
        path:`login`,
        component:Login
    },
    {
        path:`register`,
        component:Register
    },
    {
        path:`home`,
        component:Home
    },
  
    {
        path:`task`,
        component:TaskComponent,
        canActivate: [authGuard]
    },
      {
        path:`cart`,
        component:Cart,
        canActivate: [authGuard]
    },
   
];

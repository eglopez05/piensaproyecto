import { Routes } from '@angular/router';
import { HomePage } from './page/inicio/inicio.page';
import { TiendaPage } from './page/tienda/tienda.page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage
  },
  {
    path: 'tienda',
    component: TiendaPage
  }
];

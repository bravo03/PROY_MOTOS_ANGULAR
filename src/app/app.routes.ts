import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Productos } from './pages/products/products';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'nosotros', component: About },
  { path: 'producto', component: Productos },
   { path: 'contacto', component: Contact },
  { path: '**', redirectTo: '/home' } // Ruta wildcard para manejar 404
];

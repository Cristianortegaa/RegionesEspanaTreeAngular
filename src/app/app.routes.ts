import { Routes } from '@angular/router';
import { ProvinciasComponent } from './provincias/provincias';

export const routes: Routes = [
  { path: 'provincias', component: ProvinciasComponent },
  { path: '', redirectTo: '/provincias', pathMatch: 'full' }
];

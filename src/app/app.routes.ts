import { Routes } from '@angular/router';
import { CarrosList } from './carros-list/carros-list';
import { CarrosForm } from './carros-form/carros-form';

export const routes: Routes = [
  { path: '', redirectTo: 'carros', pathMatch: 'full' }, // Redireciona a home para /carros
  { path: 'carros', component: CarrosList },             // Rota da Listagem
  { path: 'carros/novo', component: CarrosForm },        // Rota de Criação
  { path: 'carros/editar/:id', component: CarrosForm }   // Rota de Edição
];
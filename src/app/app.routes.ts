import { Routes } from '@angular/router';
import { Consulta } from './components/consulta/consulta';
import { Cadastro } from './components/cadastro/cadastro';

export const routes: Routes = [
    { path: '', redirectTo: '/consulta', pathMatch: 'full'},
    { path: 'cadastro/:id', component: Cadastro },
    { path: 'consulta', component: Consulta},
    { path: 'cadastro', component: Cadastro}   
];

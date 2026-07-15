import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Inscription } from './inscription/inscription';
import { Password } from './password/password';


export const routes: Routes = [
    {path: 'login', component: Login},
    {path: 'inscription', component: Inscription},
    {path: 'password', component: Password},
    {path: '', redirectTo: 'login', pathMatch: 'full'},
];

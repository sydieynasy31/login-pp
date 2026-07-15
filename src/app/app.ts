import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Inscription } from './inscription/inscription';
import { Password } from './password/password';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Login, Inscription, Password],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('login-app');
}

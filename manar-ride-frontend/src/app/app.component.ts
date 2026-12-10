import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Login],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'manar-ride-frontend';
}

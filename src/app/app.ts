import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './pages/navbar/navbar'; 
import { Footer } from './pages/footer/footer';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { AuthModalService } from './services/auth-modal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar,Footer, Login, Register],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  authModal = inject(AuthModalService);
}
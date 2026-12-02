import { Component, DoCheck, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AuthModalService } from '../../services/auth-modal';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule],
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar implements DoCheck {
  AuthService = inject(AuthService);
  authModalService = inject(AuthModalService);
  cartService = inject(CartService);
  private router = inject(Router);

  autenticado: boolean = false;

  ngDoCheck(): void {
    this.autenticado = this.AuthService.cuentaAutenticada();
  }

 irACarrito(): void {
  if (this.AuthService.isAuthenticated()) {
    this.router.navigate(['/cart']);
  } else {
    this.authModalService.openLogin();
  }
}



  logout(): void {
    this.AuthService.logout();
    this.router.navigate(['/home']);
  }
}
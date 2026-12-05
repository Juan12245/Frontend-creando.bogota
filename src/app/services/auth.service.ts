import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../interface/user';
import { CartService } from './cart.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private cartService = inject(CartService);

  private usuarioActualEmail: string | null = sessionStorage.getItem('userEmail');
  isAuthenticated = signal<boolean>(!!sessionStorage.getItem('token'));

  constructor() {
    // Si ya había sesión activa al recargar la página, carga el carrito de ese email
    if (this.isAuthenticated() && this.usuarioActualEmail) {
      this.cartService.establecerUsuario(this.usuarioActualEmail);
    }
  }

  registrar(usuario: User): Observable<any> {
    return this.http.post(
      `http://13.184.183.51:3000/api/auth/registrar`,
      usuario
    );
  }

  ingresar(credenciales: Pick<User, "email" | "password">): Observable<any> {
    return this.http.post(
      `http://13.184.183.51:3000/api/auth/login`,
      credenciales
    );
  }

  guardarSesion(token: string, email: string): void {
    sessionStorage.setItem('token', token);
    sessionStorage.setItem('userEmail', email);
    this.usuarioActualEmail = email;
    this.isAuthenticated.set(true);
    this.cartService.establecerUsuario(email);
  }

  guardarToken(token: string, email?: string): void {
    sessionStorage.setItem('token', token);
    this.isAuthenticated.set(true);

    if (email) {
      sessionStorage.setItem('userEmail', email);
      this.usuarioActualEmail = email;
      this.cartService.establecerUsuario(email);
    }
  }

  obtenerEmailActual(): string | null {
    return this.usuarioActualEmail;
  }

  cuentaAutenticada(): boolean {
    return this.isAuthenticated();
  }

  logout(): void {
    // Limpia el carrito en pantalla/memoria, pero conserva el guardado por email en localStorage
    this.cartService.limpiarSesionCarrito();
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('userEmail');
    this.usuarioActualEmail = null;
    this.isAuthenticated.set(false);
  }
}
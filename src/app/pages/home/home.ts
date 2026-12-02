import { Component, computed, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { AuthModalService } from '../../services/auth-modal';
import { ProductosService } from '../../services/productos.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
  imports: [RouterLink]
})
export class Home {
  cartService = inject(CartService);
  AuthService = inject(AuthService);
  authModalService = inject(AuthModalService);
  private productosService = inject(ProductosService);

  productosDestacados = computed(() =>
    this.productosService.productos().slice(0, 5)
  );

  agregar(id: number): void {
    if (!this.AuthService.isAuthenticated()) {
      this.authModalService.openLogin();
      return; 
        }

    this.cartService.agregarAlCarrito(id);
  }
}

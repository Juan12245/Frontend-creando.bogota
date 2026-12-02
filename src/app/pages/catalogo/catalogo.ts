import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductosService } from '../../services/productos.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { AuthModalService } from '../../services/auth-modal';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class CatalogoComponent {
  private route = inject(ActivatedRoute);
  private productosService = inject(ProductosService);
  private cartService = inject(CartService);
  private authService = inject(AuthService);
  private authModalService = inject(AuthModalService);

  private data = toSignal(this.route.data, {
    initialValue: this.route.snapshot.data,
  });

  titulo = computed(
    () => (this.data()?.['titulo'] as string) || 'Todos los productos'
  );

  productosFiltrados = computed(() => {
    const categoria = (this.data()?.['categoria'] as string) || 'TODOS';
    return this.productosService.obtenerPorCategoria(categoria);
  });

  formatearPrecio(valor: number): string {
    return this.cartService.formatearPrecio(valor);
  }

  agregar(id: number): void {
    if (!this.authService.isAuthenticated()) {
      this.authModalService.openLogin();
      return;
    }
    this.cartService.agregarAlCarrito(id);
  }
}
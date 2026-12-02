import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { Producto, ProductosService } from './productos.service';

export interface ProductoCarrito extends Producto {
  cantidad: number;
}

const BASE_KEY = 'creando_bogota_carrito';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private productosService = inject(ProductosService);
  private usuarioActualKey: string | null = null;

  carrito = signal<ProductoCarrito[]>([]);

  cantidadTotal = computed(() =>
    this.carrito().reduce((acc, item) => acc + item.cantidad, 0)
  );

  // Suma únicamente el valor de los productos
  subtotal = computed(() =>
    this.carrito().reduce((acc, item) => acc + item.precio * item.cantidad, 0)
  );

  // $15.000 si el subtotal es menor a $50.000 (y el carrito no está vacío)
  costoEnvio = computed(() => {
    const sub = this.subtotal();
    if (sub === 0) return 0;
    return sub < 50000 ? 15000 : 0;
  });

  // Total final que pagará el cliente (productos + envío)
  total = computed(() => this.subtotal() + this.costoEnvio());
  constructor() {
    const emailGuardado = sessionStorage.getItem('userEmail');
    if (emailGuardado) {
      this.establecerUsuario(emailGuardado);
    }

    effect(() => {
      const items = this.carrito();
      if (this.usuarioActualKey) {
        localStorage.setItem(this.usuarioActualKey, JSON.stringify(items));
      }
    });
  }

  establecerUsuario(identificadorUsuario: string | null): void {
    const emailLimpio = identificadorUsuario?.trim().toLowerCase() || null;

    if (!emailLimpio) {
      this.usuarioActualKey = null;
      this.carrito.set([]);
      return;
    }

    this.usuarioActualKey = `${BASE_KEY}_${emailLimpio}`;
    try {
      const guardado = localStorage.getItem(this.usuarioActualKey);
      this.carrito.set(guardado ? JSON.parse(guardado) : []);
    } catch {
      this.carrito.set([]);
    }
  }

  agregarAlCarrito(id: number): void {
    const producto = this.productosService
      .productos()
      .find((p) => p.id === id);
    if (!producto) return;

    this.carrito.update((items) => {
      const existente = items.find((item) => item.id === id);
      if (existente) {
        return items.map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...items, { ...producto, cantidad: 1 }];
    });
  }

  aumentarItem(id: number): void {
    this.carrito.update((items) =>
      items.map((item) =>
        item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
      )
    );
  }

  disminuirItem(id: number): void {
    this.carrito.update((items) =>
      items
        .map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item
        )
        .filter((item) => item.cantidad > 0)
    );
  }

  eliminarItem(id: number): void {
    this.carrito.update((items) => items.filter((item) => item.id !== id));
  }

  limpiarSesionCarrito(): void {
    this.usuarioActualKey = null;
    this.carrito.set([]);
  }

  formatearPrecio(valor: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(valor);
  }

}

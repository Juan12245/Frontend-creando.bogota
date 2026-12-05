import { Injectable, signal } from '@angular/core';

export type CategoriaProducto =
  | 'MOLDES'
  | 'MUNECOS'
  | 'KITS'
  | 'ACCESORIOS'
  | 'TUTORIALES';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
  categoria: CategoriaProducto;
}

@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  productos = signal<Producto[]>([
    {
      id: 1,
      nombre: 'Muñeca costurera',
      precio: 20000,
      imagen: 'imagenes-general/productos/oso/oso editoado 2.jpg',
      categoria: 'MUNECOS',
    },
    {
      id: 2,
      nombre: 'Peluche oso',
      precio: 25000,
      imagen: 'imagenes-general/productos/oso/oso editoado 1.jpg',
      categoria: 'MUNECOS',
    },
    {
      id: 3,
      nombre: 'Jirafa amigurumi',
      precio: 40000,
      imagen: '/assets/imagenes-general/productos/jirafa/jirafa-editada.jpg',
      categoria: 'MUNECOS',
    },
    {
      id: 4,
      nombre: 'Molde jirafa',
      precio: 5000,
      imagen: 'imagenes-general/productos/materiales/Materiales-Jirafa.jpg',
      categoria: 'MOLDES',
    },
    {
      id: 5,
      nombre: 'Materiales crochet x5',
      precio: 80000,
      imagen: 'imagenes-general/productos/materiales/Kit-crochet-x5.jpg',
      categoria: 'KITS',
    },
  ]);

  obtenerPorCategoria(categoria: string): Producto[] {
  const catLimpia = this.normalizar(categoria);
  if (!catLimpia || catLimpia === 'TODOS') {
    return this.productos();
  }
  return this.productos().filter(
    (p) => this.normalizar(p.categoria) === catLimpia
  );
}

private normalizar(texto: string): string {
  return (texto || '')
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

}

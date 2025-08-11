import { Component } from '@angular/core';
import { Product } from '../../services/products';
import { Products } from '../../services/products';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Productos {
  /* aqui vamos a inyectar y me voy a traer los nomrbes de los productos */
  productos: Product[] = [];

  constructor(private product: Products) {
this.productos = this.product.getProducts();
}

generarEstrellas(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }


}
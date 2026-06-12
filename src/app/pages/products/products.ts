import { Component, signal } from '@angular/core';
import { ProductControllerService, ProductShowDto } from '../../openapi-client';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.html',
  imports: [
    RouterLink
  ],
  styleUrl: './products.scss'
})
export class Products {

  products = signal<ProductShowDto[]>([]);

  constructor(productService: ProductControllerService) {
    productService.getAllProducts().subscribe(data => {
      console.log('DATA:', data);
      this.products.set(data);
    });
  }
}

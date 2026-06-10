import { Component, signal } from '@angular/core';
import { ProductControllerService, ProductShowDto } from '../../openapi-client';

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.html',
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

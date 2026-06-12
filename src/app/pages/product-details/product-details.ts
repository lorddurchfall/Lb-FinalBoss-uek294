import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductControllerService, ProductDetailDto } from '../../openapi-client';

@Component({
  selector: 'app-product-details',
  standalone: true,
  templateUrl: './product-details.html',
  imports: [
    RouterLink
  ],
  styleUrl: './product-details.scss'
})
export class ProductDetails {

  product = signal<ProductDetailDto | null>(null);

  constructor(
    private route: ActivatedRoute,
    private productService: ProductControllerService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    console.log('ID AUS URL:', id);

    this.productService.getProductById(id).subscribe({
      next: (data) => {
        console.log('DETAIL PRODUCT:', data);
        this.product.set(data);
      }
    });
  }
}

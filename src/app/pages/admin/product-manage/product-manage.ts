import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductControllerService, CategoryControllerService, ProductShowDto, CategoryShowDto, ProductCreateDto, ProductUpdateDto } from '../../../openapi-client';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'pm-product-manage',
  standalone: true,
  imports: [ReactiveFormsModule, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './product-manage.html',
  styleUrl: './product-manage.scss',
})
export class ProductManage {
  products = signal<ProductShowDto[]>([]);
  categories = signal<CategoryShowDto[]>([]);
  selectedProductId = signal<number | null>(null);
  displayedColumns: string[] = ['image', 'name', 'sku', 'price', 'stock', 'actions'];
  private fb = inject(FormBuilder);
  private productService = inject(ProductControllerService);
  private categoryService = inject(CategoryControllerService);
  private toastr = inject(ToastrService);

  productForm = this.fb.group({
    sku: ['', [Validators.required]],
    active: [true],
    name: ['', [Validators.required]],
    image: ['', [Validators.required]],
    description: ['', [Validators.required]],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    categoryId: [null as number | null],
  });

  constructor() {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products.set(data);
      },
      error: (error) => {
        console.error('Fehler beim Laden der Produkte:', error);
        this.toastr.error('Produkte konnten nicht geladen werden', 'Fehler');
      }
    });
  }

  loadCategories() {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        this.categories.set(data);
      },
      error: (error) => {
        console.error('Fehler beim Laden der Kategorien:', error);
        this.toastr.error('Kategorien konnten nicht geladen werden', 'Fehler');
      }
    });
  }

  saveProduct() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      this.toastr.warning('Bitte fülle alle benötigten Felder aus', 'Formular');
      return;
    }

    if (this.selectedProductId() === null) {
      this.createProduct();
    } else {
      this.updateProduct();
    }
  }

  createProduct() {
    const dto: ProductCreateDto = this.getProductDto();

    this.productService.createProduct(dto).subscribe({
      next: () => {
        this.toastr.success('Produkt wurde erstellt', 'Erfolgreich');
        this.resetForm();
        this.loadProducts();
      },
      error: (error) => {
        console.error('Fehler beim Erstellen:', error);
        this.toastr.error('Produkt konnte nicht erstellt werden', 'Fehler');
      }
    });
  }

  updateProduct() {
    const id = this.selectedProductId();

    if (id === null) {
      return;
    }

    const dto: ProductUpdateDto = this.getProductDto();

    this.productService.updateProductById(id, dto).subscribe({
      next: () => {
        this.toastr.success('Produkt wurde gespeichert', 'Erfolgreich');
        this.resetForm();
        this.loadProducts();
      },
      error: (error) => {
        console.error('Fehler beim Speichern:', error);
        this.toastr.error('Produkt konnte nicht gespeichert werden', 'Fehler');
      }
    });
  }

  editProduct(product: ProductShowDto) {
    this.productService.getProductById(product.id).subscribe({
      next: (data) => {
        this.selectedProductId.set(data.id);
        this.productForm.patchValue({
          sku: data.sku,
          active: data.active,
          name: data.name,
          image: data.image,
          description: data.description,
          price: data.price,
          stock: data.stock,
          categoryId: data.category?.id ?? null,
        });
        this.toastr.info('Produkt kann jetzt bearbeitet werden', 'Bearbeiten');
      },
      error: (error) => {
        console.error('Fehler beim Laden vom Produkt:', error);
        this.toastr.error('Produkt konnte nicht geladen werden', 'Fehler');
      }
    });
  }

  deleteProduct(product: ProductShowDto) {
    this.productService.deleteProductById(product.id).subscribe({
      next: () => {
        this.toastr.success('Produkt wurde gelöscht', 'Gelöscht');
        this.loadProducts();

        if (this.selectedProductId() === product.id) {
          this.resetForm();
        }
      },
      error: (error) => {
        console.error('Fehler beim Löschen:', error);
        this.toastr.error('Produkt konnte nicht gelöscht werden', 'Fehler');
      }
    });
  }

  resetForm() {
    this.selectedProductId.set(null);
    this.productForm.reset({
      sku: '',
      active: true,
      name: '',
      image: '',
      description: '',
      price: 0,
      stock: 0,
      categoryId: null,
    });
  }

  getProductDto(): ProductCreateDto {
    const categoryId = Number(this.productForm.value.categoryId) || undefined;

    return {
      sku: this.productForm.value.sku!,
      active: this.productForm.value.active ?? true,
      name: this.productForm.value.name!,
      image: this.productForm.value.image!,
      description: this.productForm.value.description!,
      price: Number(this.productForm.value.price),
      stock: Number(this.productForm.value.stock),
      categoryId: categoryId,
    };
  }
}

import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CategoryControllerService, CategoryDetailDto } from '../../openapi-client';

@Component({
  selector: 'app-category-details',
  standalone: true,
  templateUrl: './category-details.html',
  imports: [
    RouterLink
  ],
  styleUrl: './category-details.scss'
})
export class CategoryDetails {

  category = signal<CategoryDetailDto | null>(null);

  constructor(
    private route: ActivatedRoute,
    private categoryService: CategoryControllerService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    console.log('ID AUS URL:', id);

    this.categoryService.getCategoryById(id).subscribe({
      next: (data) => {
        console.log('DETAIL CATEGORY:', data);
        this.category.set(data);
      },
      error: (error) => {
        console.error('Fehler beim Laden der Kategorie:', error);
      }
    });
  }
}

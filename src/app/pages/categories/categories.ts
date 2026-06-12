import { Component, signal } from '@angular/core';
import { CategoryControllerService, CategoryShowDto } from '../../openapi-client';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './categories.html',
  styleUrl: './categories.scss'
})
export class Categories {

  categories = signal<CategoryShowDto[]>([]);

  constructor(categoryService: CategoryControllerService) {
    categoryService.getAllCategories().subscribe(data => {
      console.log('DATA:', data);
      this.categories.set(data);
    });
  }
}

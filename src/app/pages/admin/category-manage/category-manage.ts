import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CategoryControllerService, CategoryShowDto, CategoryCreateDto, CategoryUpdateDto } from '../../../openapi-client';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'pm-category-manage',
  standalone: true,
  imports: [ReactiveFormsModule, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './category-manage.html',
  styleUrl: './category-manage.scss',
})
export class CategoryManage {
  categories = signal<CategoryShowDto[]>([]);
  selectedCategoryId = signal<number | null>(null);
  displayedColumns: string[] = ['name', 'actions'];
  private fb = inject(FormBuilder);
  private categoryService = inject(CategoryControllerService);
  private toastr = inject(ToastrService);

  categoryForm = this.fb.group({
    name: ['', [Validators.required]],
    active: [true],
  });

  constructor() {
    this.loadCategories();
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

  saveCategory() {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      this.toastr.warning('Bitte gib einen Namen ein', 'Formular');
      return;
    }

    if (this.selectedCategoryId() === null) {
      this.createCategory();
    } else {
      this.updateCategory();
    }
  }

  createCategory() {
    const dto: CategoryCreateDto = this.getCategoryDto();

    this.categoryService.createCategory(dto).subscribe({
      next: () => {
        this.toastr.success('Kategorie wurde erstellt', 'Erfolgreich');
        this.resetForm();
        this.loadCategories();
      },
      error: (error) => {
        console.error('Fehler beim Erstellen:', error);
        this.toastr.error('Kategorie konnte nicht erstellt werden', 'Fehler');
      }
    });
  }

  updateCategory() {
    const id = this.selectedCategoryId();

    if (id === null) {
      return;
    }

    const dto: CategoryUpdateDto = this.getCategoryDto();

    this.categoryService.updateCategoryById(id, dto).subscribe({
      next: () => {
        this.toastr.success('Kategorie wurde gespeichert', 'Erfolgreich');
        this.resetForm();
        this.loadCategories();
      },
      error: (error) => {
        console.error('Fehler beim Speichern:', error);
        this.toastr.error('Kategorie konnte nicht gespeichert werden', 'Fehler');
      }
    });
  }

  editCategory(category: CategoryShowDto) {
    this.categoryService.getCategoryById(category.id).subscribe({
      next: (data) => {
        this.selectedCategoryId.set(data.id);
        this.categoryForm.patchValue({
          name: data.name,
          active: data.active,
        });
        this.toastr.info('Kategorie kann jetzt bearbeitet werden', 'Bearbeiten');
      },
      error: (error) => {
        console.error('Fehler beim Laden der Kategorie:', error);
        this.toastr.error('Kategorie konnte nicht geladen werden', 'Fehler');
      }
    });
  }

  deleteCategory(category: CategoryShowDto) {
    this.categoryService.deleteCategoryById(category.id).subscribe({
      next: () => {
        this.toastr.success('Kategorie wurde gelöscht', 'Gelöscht');
        this.loadCategories();

        if (this.selectedCategoryId() === category.id) {
          this.resetForm();
        }
      },
      error: (error) => {
        console.error('Fehler beim Löschen:', error);
        this.toastr.error('Kategorie konnte nicht gelöscht werden', 'Fehler');
      }
    });
  }

  resetForm() {
    this.selectedCategoryId.set(null);
    this.categoryForm.reset({
      name: '',
      active: true,
    });
  }

  getCategoryDto(): CategoryCreateDto {
    return {
      name: this.categoryForm.value.name!,
      active: this.categoryForm.value.active ?? true,
    };
  }
}

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home)
  },

  {
    path: 'auth/register',
    loadComponent: () =>
      import('./pages/register/register').then(m => m.Register)
  },

  {
    path: 'auth/login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },

  {
    path: 'categories',
    loadComponent: () =>
      import('./pages/categories/categories').then(m => m.Categories)
  },

  {
    path: 'categories/:id',
    loadComponent: () =>
      import('./pages/category-details/category-details').then(m => m.CategoryDetails)
  },

  {
    path: 'products',
    loadComponent: () =>
      import('./pages/products/products').then(m => m.Products)
  },

  {
    path: 'products/:id',
    loadComponent: () =>
      import('./pages/product-details/product-details').then(m => m.ProductDetails)
  },

  {
    path: 'admin/manage',
    loadComponent: () =>
      import('./pages/admin/manage/manage').then(m => m.Manage)
  },

  {
    path: 'admin/manage/users',
    loadComponent: () =>
      import('./pages/admin/user-manage/user-manage').then(m => m.UserManage)
  },

  {
    path: 'admin/manage/products',
    loadComponent: () =>
      import('./pages/admin/product-manage/product-manage').then(m => m.ProductManage)
  },

  {
    path: 'admin/manage/products/create',
    loadComponent: () =>
      import('./pages/admin/create-product/create-product').then(m => m.CreateProduct)
  },

  {
    path: 'admin/manage/products/update',
    loadComponent: () =>
      import('./pages/admin/update-product/update-product').then(m => m.UpdateProduct)
  },

  {
    path: 'admin/manage/products/remove',
    loadComponent: () =>
      import('./pages/admin/remove-product/remove-product').then(m => m.RemoveProduct)
  },

  {
    path: 'admin/manage/category',
    loadComponent: () =>
      import('./pages/admin/category-manage/category-manage').then(m => m.CategoryManage)
  },

  {
    path: 'admin/manage/category/create',
    loadComponent: () =>
      import('./pages/admin/create-category/create-category').then(m => m.CreateCategory)
  },

  {
    path: 'admin/manage/category/update',
    loadComponent: () =>
      import('./pages/admin/update-category/update-category').then(m => m.UpdateCategory)
  },

  {
    path: 'admin/manage/category/remove',
    loadComponent: () =>
      import('./pages/admin/remove-category/remove-category').then(m => m.RemoveCategory)
  }
];

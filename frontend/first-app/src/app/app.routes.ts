// import { Routes } from '@angular/router';
// import { HomeComponent } from './home/home';
// import { BooksComponent } from './books/books';
// import { UsersComponent } from './users/users';
// import { ProductsComponent } from './products/products';


// export const routes: Routes = [
//   { path: '', component: HomeComponent },
//   { path: 'books', component: BooksComponent },
//   { path: 'users', component: UsersComponent },
//   { path: 'products', component: ProductsComponent },
//   { path: '**', redirectTo: '' }
// ];

import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', loadComponent: () => import('./login/login').then(m => m.LoginComponent) },
  { path: 'home', loadComponent: () => import('./home/home').then(m => m.HomeComponent) },
  { path: 'products', loadComponent: () => import('./products/products').then(m => m.ProductsComponent) },

  { path: 'product/:id/stock', loadComponent: () => import('./product-stock/product-stock').then(m => m.ProductStockComponent) },

  { path: '**', redirectTo: 'login' },
  { path: 'cart', loadComponent: () => import('./cart/cart').then(m => m.CartComponent) },

];

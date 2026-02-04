import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { BooksComponent } from './books/books';
import { UsersComponent } from './users/users';
import { ProductsComponent } from './products/products';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'books', component: BooksComponent },
  { path: 'users', component: UsersComponent },
  { path: 'products', component: ProductsComponent },
  { path: '**', redirectTo: '' }
];

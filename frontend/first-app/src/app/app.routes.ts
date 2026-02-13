import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { HomeComponent } from './home/home';
import { ProductsComponent } from './products/products';
import { ProductStockComponent } from './product-stock/product-stock';
import { CartComponent } from './cart/cart';
import { AddProductComponent } from './add-product/add-product';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'details', component: ProductsComponent },
  { path: 'add-product', component: AddProductComponent },
  { path: 'product/:id', component: ProductStockComponent },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: 'login' }
];

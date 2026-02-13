import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  id: number;
  nomProduit: string;
  quantiteStock: number;
  prixUnitaire?: number;
  description?: string;
  seuilAlerte?: number;
  unite?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = '/api/products';

  constructor() { }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  getOutOfStock(limit: number = 10): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/rupture/top10`);
  }

  getByShortage(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/rupture`);
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }

  removeStock(productId: number, quantity: number): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/${productId}/remove-stock`, { quantity });
  }

  validateOrder(items: { productId: number, quantity: number }[]): Observable<any> {
    return this.http.post('/api/orders/validate', { items });
  }
}

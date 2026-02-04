import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Product {
  id: number;
  nomProduit: string;
  description: string;
  prixUnitaire: number;
  quantiteStock: number;
  seuilAlerte: number | null;
  unite: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'http://localhost:8080/api/products';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  updateSeuil(id: number, seuilAlerte: number): Observable<Product> {
  return this.http.patch<Product>(`${this.apiUrl}/${id}/seuil`, { seuilAlerte });
}

}

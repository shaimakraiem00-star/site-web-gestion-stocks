import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators'; 



@Injectable({ providedIn: 'root' })
export class ProductService {
  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // ✅ liste (ton endpoint qui marche)
  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/book`);
  }

  // ✅ détail (si tu l'as)
  getProduct(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/book/${id}`);
  }

  updateSeuil(id: number, seuilAlerte: number): Observable<any> {
  return this.http.put(`${this.baseUrl}/book/${id}/seuil`, { seuilAlerte });
}
getTop10RuptureLocal(): Observable<any[]> {
  return this.getProducts().pipe(
    map(list =>
      [...list]
        .filter(p => (p.quantiteStock ?? 0) <= (p.seuilAlerte ?? 0))
        .sort((a, b) => (a.quantiteStock ?? 0) - (b.quantiteStock ?? 0))
        .slice(0, 10)
    )
  );
}


getProductsByRuptureLocal(): Observable<any[]> {
  return this.getProducts().pipe(
    map((list: any[]) =>
      [...list].sort((a, b) => (a.quantiteStock ?? 0) - (b.quantiteStock ?? 0))
    )
  );
}

}

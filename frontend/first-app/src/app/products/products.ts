import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { ProductService } from '../service/product.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h1>Produits (classés par rupture)</h1>
    <a routerLink="/home">⬅ Retour</a>

    <ng-container *ngIf="products$ | async as products; else loading">
      <table border="1" cellpadding="6">
        <tr>
          <th>Nom</th>
          <th>Stock</th>
          <th>Seuil</th>
        </tr>
        <tr *ngFor="let p of products">
          <td>
            <a [routerLink]="['/product', p.id, 'stock']">
              {{ p.nomProduit ?? p.title }}
            </a>
          </td>
          <td>{{ p.quantiteStock }}</td>
          <td>{{ p.seuilAlerte }}</td>
        </tr>
      </table>

      <pre>{{ products | json }}</pre>
    </ng-container>

    <ng-template #loading>
      <p>Chargement…</p>
    </ng-template>
  `
})
export class ProductsComponent {
  products$: Observable<any[]>;

  constructor(private productService: ProductService) {
    this.products$ = this.productService.getProductsByRuptureLocal();
  }
}

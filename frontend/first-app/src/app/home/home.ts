import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { ProductService } from '../service/product.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header style="display:flex; justify-content:space-between; align-items:center;">
      <h1>Accueil</h1>
      <a routerLink="/cart">🛒 Panier</a>
    </header>

    <a routerLink="/products">📋 Détails (tous les produits)</a>

    <h2>Top 10 en rupture</h2>

    <ng-container *ngIf="top10$ | async as top10; else loading">
      <ul>
        <li *ngFor="let p of top10">
          <a [routerLink]="['/product', p.id, 'stock']">
            {{ p.nomProduit }} — stock: {{ p.quantiteStock }}
          </a>
        </li>
      </ul>

      <pre>{{ top10 | json }}</pre>
    </ng-container>

    <ng-template #loading>
      <p>Chargement…</p>
    </ng-template>
  `
})
export class HomeComponent {
  top10$: Observable<any[]>;

  constructor(private productService: ProductService) {
    this.top10$ = this.productService.getTop10RuptureLocal();
  }
}

import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../service/product.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container" style="padding-top: 2rem;">
      <div class="grid-cols-2">
        <!-- Colonne Gauche -->
        <div>
          <div class="card">
            <h2 class="text-xl font-bold mb-4">Top 10 Produits en Rupture</h2>
            <div *ngIf="errorMessage" class="p-4 mb-4 bg-red-100 text-red-700 rounded">
                {{ errorMessage }}
            </div>
            <div class="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Produit</th>
                    <th>Stock</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let product of outOfStockProducts">
                    <td>{{ product.nomProduit }}</td>
                    <td class="text-danger font-bold">{{ product.quantiteStock }}</td>
                    <td>
                      <a [routerLink]="['/product', product.id]" class="btn btn-secondary btn-sm">Gérer</a>
                    </td>
                  </tr>
                  <tr *ngIf="outOfStockProducts.length === 0">
                    <td colspan="3" class="text-center text-muted">Aucun produit en rupture critique.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          <div class="card mt-4">
             <h3 class="text-lg font-bold mb-2">Aperçu rapide</h3>
             <p class="text-muted">Les produits nécessitant une attention immédiate apparaissent ci-dessus.</p>
          </div>
        </div>

        <!-- Colonne Droite -->
        <div class="flex flex-col gap-4">
          <div class="card">
            <h2 class="text-xl font-bold mb-4">Actions Rapides</h2>
            <div class="flex flex-col gap-2">
              <a routerLink="/add-product" class="btn btn-primary w-full">➕ Ajouter un Produit</a>
              <a routerLink="/details" class="btn btn-secondary w-full">Voir tout le stock</a>
              <a routerLink="/cart" class="btn btn-secondary w-full">Voir le panier fournisseur</a>
            </div>
          </div>

          <div class="card">
            <h2 class="text-xl font-bold mb-4">Statistiques</h2>
            <div class="stats-grid">
               <div class="stat-item">
                 <span class="text-muted text-sm">Total Produits</span>
                 <strong class="text-2xl block">{{ totalProductsCount }}</strong>
               </div>
               <div class="stat-item">
                 <span class="text-muted text-sm">En Rupture</span>
                 <strong class="text-2xl block text-danger">{{ outOfStockProducts.length }}</strong>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .text-xl { font-size: 1.25rem; }
    .text-lg { font-size: 1.125rem; }
    .font-bold { font-weight: 700; }
    .mb-4 { margin-bottom: 1rem; }
    .mb-2 { margin-bottom: 0.5rem; }
    .mt-4 { margin-top: 1rem; }
    .flex { display: flex; }
    .flex-col { flex-direction: column; }
    .gap-4 { gap: 1rem; }
    .gap-2 { gap: 0.5rem; }
    .w-full { width: 100%; }
    .text-center { text-align: center; }
    .text-muted { color: var(--text-muted); }
    .text-sm { font-size: 0.875rem; }
    .text-2xl { font-size: 1.5rem; }
    .block { display: block; }

    .stats-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    .stat-item {
      padding: 1rem;
      background: var(--background);
      border-radius: 8px;
    }
  `]
})
export class HomeComponent {
  productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  outOfStockProducts: Product[] = [];
  errorMessage = '';
  totalProductsCount = 0;

  ngOnInit() {
    this.productService.getOutOfStock(10).subscribe({
      next: (data) => {
        this.outOfStockProducts = [...data];
        console.log('Out of stock data:', data);
        console.log('Array length:', this.outOfStockProducts.length);
        console.log('First product:', this.outOfStockProducts[0]);
        this.cdr.detectChanges();
      },
      error: (e) => {
        console.error(e);
        this.errorMessage = 'Erreur chargement Top 10: ' + e.message;
      }
    });

    this.productService.getProducts().subscribe({
      next: (data) => {
        this.totalProductsCount = data.length;
        this.cdr.detectChanges();
      },
      error: (e) => {
        this.errorMessage += ' | Erreur chargement Total: ' + e.message;
      }
    });
  }
}

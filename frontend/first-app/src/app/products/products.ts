import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../service/product.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container" style="padding-top: 2rem;">
      <div class="card">
        <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-bold">État des Stocks</h2>
            <button class="btn btn-primary" (click)="loadProducts()">Actualiser</button>
        </div>
        
        <!-- Search Bar -->
        <div class="search-container mb-4">
          <input 
            type="text" 
            [(ngModel)]="searchTerm" 
            (ngModelChange)="filterProducts()"
            placeholder="🔍 Rechercher un produit par nom..."
            class="search-input">
          <span *ngIf="searchTerm" class="search-info">{{ filteredProducts.length }} résultat(s) trouvé(s)</span>
        </div>
        
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom du Produit</th>
                <th>Stock Actuel</th>
                <th>Statut</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let p of filteredProducts">
                <td>#{{ p.id }}</td>
                <td>{{ p.nomProduit }}</td>
                <td [class.text-danger]="p.quantiteStock === 0" [class.text-warning]="p.quantiteStock < 5">
                    {{ p.quantiteStock }}
                </td>
                <td>
                    <span *ngIf="p.quantiteStock === 0" class="badge bg-danger">Rupture</span>
                    <span *ngIf="p.quantiteStock > 0 && p.quantiteStock < 5" class="badge bg-warning">Faible</span>
                    <span *ngIf="p.quantiteStock >= 5" class="badge bg-success">OK</span>
                </td>
                <td>
                  <a [routerLink]="['/product', p.id]" class="btn btn-secondary btn-sm">Gérer</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .flex { display: flex; }
    .justify-between { justify-content: space-between; }
    .items-center { align-items: center; }
    .mb-4 { margin-bottom: 1rem; }
    .text-xl { font-size: 1.25rem; }
    .font-bold { font-weight: 700; }
    
    .badge {
        padding: 0.25em 0.6em;
        border-radius: 4px;
        color: white;
        font-size: 0.75rem;
        font-weight: 600;
    }
    .bg-danger { background-color: var(--danger); }
    .bg-warning { background-color: var(--warning); color: black; }
    .bg-success { background-color: var(--success); }
    
    .search-container {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .search-input {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 2px solid var(--border);
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.2s;
    }
    .search-input:focus {
      outline: none;
      border-color: var(--primary);
    }
    .search-info {
      font-size: 0.875rem;
      color: var(--text-muted);
      font-style: italic;
    }
  `]
})
export class ProductsComponent {
  productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm: string = '';

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getByShortage().subscribe({
      next: (data) => {
        this.products = data;
        this.filteredProducts = data;
        this.cdr.detectChanges();
      },
      error: (e) => console.error(e)
    });
  }

  filterProducts() {
    if (!this.searchTerm.trim()) {
      this.filteredProducts = this.products;
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredProducts = this.products.filter(p =>
        p.nomProduit.toLowerCase().includes(term)
      );
    }
  }
}

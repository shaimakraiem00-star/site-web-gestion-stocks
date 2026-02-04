import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BehaviorSubject, shareReplay, switchMap } from 'rxjs';
import { ProductService, Product } from '../service/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page">
      <header class="topbar">
        <div>
          <h1>📦 Produits</h1>
          <p class="subtitle">Liste et recherche des produits.</p>
        </div>

        <div style="display:flex; gap:10px;">
          <a class="btn" routerLink="/">🏠 Accueil</a>
          <a class="btn" routerLink="/users">👤 Users</a>
        </div>
      </header>

      <section class="card">
        <div class="card-header">
          <div class="stat">
            <span class="stat-label">Total</span>
            <span class="stat-value">{{ (products$ | async)?.length ?? 0 }}</span>
          </div>

          <div class="search">
            <span class="search-icon">🔎</span>
            <input
              class="search-input"
              type="text"
              placeholder="Rechercher (nom, description)…"
              [(ngModel)]="q"
            />
          </div>
        </div>

        <ng-container *ngIf="products$ | async as products; else loading">
          <div class="table-wrap" *ngIf="filtered(products).length > 0; else empty">
            <table class="table">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Description</th>
                  <th class="mono">Prix</th>
                  <th class="mono">Stock</th>
                  <th>Seuil</th>
                  <th>Unité</th>
                </tr>
              </thead>

              <tbody>
                <tr *ngFor="let p of filtered(products)">
                  <td class="title">{{ p.nomProduit }}</td>
                  <td>{{ p.description }}</td>
                  <td class="mono">{{ p.prixUnitaire }}</td>
                  <td class="mono">{{ p.quantiteStock }}</td>

                  <!-- ✅ Seuil éditable -->
                  <td>
                    <ng-container *ngIf="initDraft(p)">
                      <div style="display:flex; gap:8px; align-items:center;">
                        <input
                          type="number"
                          min="0"
                          style="width:90px; padding:6px; border:1px solid var(--border); border-radius:10px;"
                          [(ngModel)]="seuilDraft[p.id]"
                        />
                        <button class="btn" (click)="saveSeuil(p)">💾</button>
                      </div>
                    </ng-container>
                  </td>

                  <td>{{ p.unite }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ng-template #empty>
            <div class="empty">
              <div class="empty-emoji">🫥</div>
              <div class="empty-title">Aucun produit</div>
              <div class="empty-text">Aucun résultat pour cette recherche.</div>
            </div>
          </ng-template>
        </ng-container>

        <ng-template #loading>
          <div class="loading">
            <div class="spinner"></div>
            <p>Chargement des produits…</p>
          </div>
        </ng-template>
      </section>
    </div>
  `
})
export class ProductsComponent {
  private refresh$ = new BehaviorSubject<void>(undefined);

  products$ = this.refresh$.pipe(
    switchMap(() => this.productService.getProducts()),
    shareReplay(1)
  );

  q = '';

  // ✅ valeurs dans les inputs (1 seuil par produit)
  seuilDraft: Record<number, number> = {};

  constructor(private productService: ProductService) {}

  filtered(products: Product[]): Product[] {
    const v = this.q.trim().toLowerCase();
    if (!v) return products;

    return products.filter(p =>
      (p.nomProduit ?? '').toLowerCase().includes(v) ||
      (p.description ?? '').toLowerCase().includes(v)
    );
  }

  // ✅ initialise l'input une seule fois par produit
  initDraft(p: Product): true {
    if (this.seuilDraft[p.id] === undefined) {
      this.seuilDraft[p.id] = p.seuilAlerte ?? 0;
    }
    return true;
  }

  saveSeuil(p: Product): void {
    const val = Number(this.seuilDraft[p.id]);

    if (!Number.isFinite(val) || val < 0) {
      alert('Seuil invalide (>= 0)');
      return;
    }

    this.productService.updateSeuil(p.id, val).subscribe({
      next: () => this.refresh$.next(),
      error: (err) => {
        console.error(err);
        alert("Erreur lors de la mise à jour du seuil");
      }
    });
  }
}

import { Component, inject, signal, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService, Product } from '../service/product.service';
import { CartService } from '../service/cart.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-stock',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container" style="padding-top: 2rem;" *ngIf="product">
      <div class="card max-w-2xl mx-auto">
        <h2 class="text-xl font-bold mb-4">Gestion du Stock</h2>
        
        <div class="product-details mb-6">
            <h3 class="text-2xl font-bold text-primary">{{ product.nomProduit }}</h3>
            <p class="text-muted">ID: #{{ product.id }}</p>
            <div class="stock-status mt-2">
                <span class="font-bold">Stock Actuel:</span>
                <span [class.text-danger]="product.quantiteStock === 0" class="text-xl ml-2">{{ product.quantiteStock }}</span>
            </div>
        </div>

        <div class="action-box bg-slate-50 p-4 rounded-lg border">
            <label class="block mb-2 font-medium">Quantité à commander</label>
            <div class="flex gap-2">
                <input type="number" [(ngModel)]="quantityToAdd" min="1" class="form-control" style="width: 100px;">
                <button (click)="addToCart()" class="btn btn-primary">Ajouter au panier fournisseur</button>
            </div>
             <p *ngIf="message" class="mt-2 text-success font-medium">{{ message }}</p>
        </div>

        <!-- Remove Stock Section -->
        <div class="action-box bg-red-50 p-4 rounded-lg border border-red-200 mt-4">
            <label class="block mb-2 font-medium text-danger">⚠️ Retirer du stock (Vente)</label>
            <div class="flex gap-2">
                <input type="number" [(ngModel)]="quantityToRemove" min="1" [max]="product.quantiteStock" class="form-control" style="width: 100px;">
                <button (click)="removeStock()" [disabled]="!product.quantiteStock" class="btn btn-danger">Retirer du stock</button>
            </div>
            <p *ngIf="removeMessage" class="mt-2 font-medium" [class.text-success]="!removeError" [class.text-danger]="removeError">{{ removeMessage }}</p>
        </div>

        <div class="mt-6">
            <a routerLink="/home" class="btn btn-secondary">Retour au tableau de bord</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .max-w-2xl { max-width: 42rem; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .text-primary { color: var(--primary); }
    .text-muted { color: var(--text-muted); }
    .bg-slate-50 { background-color: #f8fafc; }
    .p-4 { padding: 1rem; }
    .rounded-lg { border-radius: 0.5rem; }
    .border { border: 1px solid var(--border); }
    .border-red-200 { border-color: #fecaca; }
    .bg-red-50 { background-color: #fef2f2; }
    .block { display: block; }
    .form-control {
        padding: 0.5rem;
        border: 1px solid var(--border);
        border-radius: 6px;
    }
    .ml-2 { margin-left: 0.5rem; }
  `]
})
export class ProductStockComponent {
  route = inject(ActivatedRoute);
  productService = inject(ProductService);
  cartService = inject(CartService);
  private cdr = inject(ChangeDetectorRef);

  product?: Product;
  quantityToAdd = 1;
  quantityToRemove = 1;
  message = '';
  removeMessage = '';
  removeError = false;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadProduct(id);
    }
  }

  loadProduct(id: number) {
    this.productService.getProduct(id).subscribe({
      next: (p) => {
        this.product = p;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  addToCart() {
    if (this.product && this.quantityToAdd > 0) {
      this.cartService.addItem(this.product, this.quantityToAdd);
      this.message = 'Ajouté au panier !';
      setTimeout(() => this.message = '', 3000);
      this.quantityToAdd = 1;
    }
  }

  removeStock() {
    if (this.product && this.quantityToRemove > 0) {
      this.productService.removeStock(this.product.id, this.quantityToRemove).subscribe({
        next: (updatedProduct) => {
          this.product = updatedProduct;
          this.removeMessage = `Stock retiré avec succès ! Nouveau stock: ${updatedProduct.quantiteStock}`;
          this.removeError = false;
          this.quantityToRemove = 1;
          setTimeout(() => this.removeMessage = '', 4000);
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.removeMessage = err.error?.message || err.message || 'Erreur lors du retrait';
          this.removeError = true;
          setTimeout(() => this.removeMessage = '', 4000);
        }
      });
    }
  }
}

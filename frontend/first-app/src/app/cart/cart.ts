import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../service/cart.service';
import { ProductService } from '../service/product.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container" style="padding-top: 2rem;">
      <div class="card">
        <h2 class="text-xl font-bold mb-4">Panier Fournisseur</h2>
        
        <div *ngIf="cartItems().length === 0" class="text-center py-8">
            <p class="text-muted mb-4">Votre panier est vide.</p>
            <a routerLink="/details" class="btn btn-primary">Parcourir le stock</a>
        </div>

        <div *ngIf="cartItems().length > 0">
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Produit</th>
                            <th>Quantité</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr *ngFor="let item of cartItems()">
                            <td>{{ item.product.nomProduit }}</td>
                            <td>{{ item.quantity }}</td>
                            <td>
                                <button (click)="removeItem(item.product.id)" class="btn btn-danger btn-sm">Retirer</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="actions mt-6 flex justify-end gap-4">
                <button (click)="clearCart()" class="btn btn-secondary">Vider le panier</button>
                <button (click)="validateOrder()" class="btn btn-primary">Valider la commande</button>
            </div>
            
            <p *ngIf="successMessage" class="mt-4 text-success text-center font-bold">{{ successMessage }}</p>
            <p *ngIf="errorMessage" class="mt-4 text-danger text-center font-bold">{{ errorMessage }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .py-8 { padding-top: 2rem; padding-bottom: 2rem; }
    .flex { display: flex; }
    .justify-end { justify-content: flex-end; }
    .gap-4 { gap: 1rem; }
    .mt-6 { margin-top: 1.5rem; }
    .mt-4 { margin-top: 1rem; }
    .btn-sm { padding: 0.25rem 0.5rem; font-size: 0.75rem; }
  `]
})
export class CartComponent {
  cartService = inject(CartService);
  productService = inject(ProductService);
  cartItems = this.cartService.getItems();
  successMessage = '';
  errorMessage = '';

  removeItem(id: number) {
    this.cartService.removeItem(id);
  }

  clearCart() {
    this.cartService.clear();
    this.successMessage = '';
    this.errorMessage = '';
  }

  validateOrder() {
    const items = this.cartItems().map(item => ({
      productId: item.product.id,
      quantity: item.quantity
    }));

    this.productService.validateOrder(items).subscribe({
      next: (response) => {
        this.successMessage = response.message || 'Commande validée ! Stock mis à jour.';
        this.errorMessage = '';
        setTimeout(() => {
          this.cartService.clear();
          this.successMessage = '';
        }, 3000);
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de la validation: ' + (err.error?.error || err.message);
        this.successMessage = '';
      }
    });
  }
}

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductService, Product } from '../service/product.service';

@Component({
    selector: 'app-add-product',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink],
    template: `
    <div class="container" style="padding-top: 2rem;">
      <div class="card max-w-2xl mx-auto">
        <h2 class="text-xl font-bold mb-4">Ajouter un Nouveau Produit</h2>
        
        <form (ngSubmit)="onSubmit()" #productForm="ngForm">
          <div class="form-group">
            <label for="nomProduit">Nom du Produit *</label>
            <input 
              type="text" 
              id="nomProduit" 
              name="nomProduit"
              [(ngModel)]="product.nomProduit" 
              required
              class="form-control">
          </div>

          <div class="form-group">
            <label for="description">Description</label>
            <textarea 
              id="description" 
              name="description"
              [(ngModel)]="product.description" 
              rows="3"
              class="form-control"></textarea>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="prixUnitaire">Prix Unitaire (€) *</label>
              <input 
                type="number" 
                id="prixUnitaire" 
                name="prixUnitaire"
                [(ngModel)]="product.prixUnitaire" 
                step="0.01"
                min="0"
                required
                class="form-control">
            </div>

            <div class="form-group">
              <label for="quantiteStock">Quantité en Stock *</label>
              <input 
                type="number" 
                id="quantiteStock" 
                name="quantiteStock"
                [(ngModel)]="product.quantiteStock" 
                min="0"
                required
                class="form-control">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="seuilAlerte">Seuil d'Alerte *</label>
              <input 
                type="number" 
                id="seuilAlerte" 
                name="seuilAlerte"
                [(ngModel)]="product.seuilAlerte" 
                min="0"
                required
                class="form-control">
            </div>

            <div class="form-group">
              <label for="unite">Unité *</label>
              <select 
                id="unite" 
                name="unite"
                [(ngModel)]="product.unite" 
                required
                class="form-control">
                <option value="">Sélectionner...</option>
                <option value="pièce">Pièce</option>
                <option value="boîte">Boîte</option>
                <option value="ramette">Ramette</option>
                <option value="paquet">Paquet</option>
                <option value="lot">Lot</option>
              </select>
            </div>
          </div>

          <div *ngIf="errorMessage" class="alert alert-danger">
            {{ errorMessage }}
          </div>

          <div *ngIf="successMessage" class="alert alert-success">
            {{ successMessage }}
          </div>

          <div class="form-actions">
            <button type="button" routerLink="/details" class="btn btn-secondary">Annuler</button>
            <button type="submit" [disabled]="!productForm.form.valid || isSubmitting" class="btn btn-primary">
              {{ isSubmitting ? 'Enregistrement...' : 'Ajouter le Produit' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .max-w-2xl { max-width: 42rem; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .form-group {
      margin-bottom: 1rem;
    }
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }
    .form-control {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid var(--border);
      border-radius: 4px;
      font-size: 1rem;
    }
    .form-control:focus {
      outline: none;
      border-color: var(--primary);
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
      margin-top: 1.5rem;
    }
    .alert {
      padding: 0.75rem 1rem;
      margin-bottom: 1rem;
      border-radius: 4px;
    }
    .alert-danger {
      background-color: #fee;
      color: #c33;
      border: 1px solid #fcc;
    }
    .alert-success {
      background-color: #efe;
      color: #3c3;
      border: 1px solid #cfc;
    }
  `]
})
export class AddProductComponent {
    productService = inject(ProductService);
    router = inject(Router);

    product: Partial<Product> = {
        nomProduit: '',
        description: '',
        prixUnitaire: 0,
        quantiteStock: 0,
        seuilAlerte: 10,
        unite: ''
    };

    isSubmitting = false;
    errorMessage = '';
    successMessage = '';

    onSubmit() {
        this.isSubmitting = true;
        this.errorMessage = '';
        this.successMessage = '';

        this.productService.createProduct(this.product).subscribe({
            next: (response) => {
                this.successMessage = 'Produit ajouté avec succès !';
                this.isSubmitting = false;
                setTimeout(() => {
                    this.router.navigate(['/details']);
                }, 1500);
            },
            error: (err) => {
                this.errorMessage = 'Erreur lors de l\'ajout du produit: ' + (err.error?.message || err.message);
                this.isSubmitting = false;
            }
        });
    }
}

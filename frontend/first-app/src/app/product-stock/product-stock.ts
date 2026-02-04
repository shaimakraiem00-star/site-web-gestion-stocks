import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../service/product.service';
import { CartService } from '../service/cart.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <a routerLink="/home">⬅ Retour</a>
    <a routerLink="/cart" style="margin-left:10px;">🛒 Panier</a>

    <h1>Gestion stock</h1>

    <ng-container *ngIf="product; else loading">
      <h3>{{ product.nomProduit ?? product.title }}</h3>
      <p>Stock actuel : {{ product.quantiteStock }}</p>

      <div style="display:flex; gap:10px; align-items:center;">
        <input type="number" [(ngModel)]="qty" min="1" style="width:90px;" />
        <button (click)="addToCart()">Ajouter au panier</button>
      </div>

      <p *ngIf="msg" style="color:green">{{ msg }}</p>

      <pre>{{ product | json }}</pre>
    </ng-container>

    <ng-template #loading>
      <p>Chargement…</p>
    </ng-template>
  `
})
export class ProductStockComponent {
  product: any = null;
  qty = 1;
  msg = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProduct(id).subscribe(p => this.product = p);
  }

  addToCart() {
    if (!this.product) return;
    if (!Number.isFinite(this.qty) || this.qty <= 0) return;

    this.cartService.addItem({
      productId: this.product.id,
      title: this.product.nomProduit ?? this.product.title ?? 'Produit',
      quantity: this.qty,
    });

    this.msg = '✅ Ajouté au panier';
  }
}

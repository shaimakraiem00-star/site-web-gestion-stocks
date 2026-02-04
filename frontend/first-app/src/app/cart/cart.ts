import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../service/cart.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h1>Panier</h1>
    <a routerLink="/home">⬅ Retour</a>

    <div *ngIf="items.length === 0">
      <p>Panier vide.</p>
    </div>

    <ul *ngIf="items.length > 0">
      <li *ngFor="let it of items">
        {{ it.title }} — quantité: {{ it.quantity }}
        <button (click)="remove(it.productId)">X</button>
      </li>
    </ul>

    <button *ngIf="items.length > 0" (click)="send()">📤 Envoyer commande</button>
    <button *ngIf="items.length > 0" (click)="clear()">🧹 Vider panier</button>

    <pre>{{ items | json }}</pre>
  `
})
export class CartComponent {
  get items() {
    return this.cartService.getItems();
  }

  constructor(private cartService: CartService) {}

  remove(id: number) {
    this.cartService.removeItem(id);
  }

  clear() {
    this.cartService.clear();
  }

  send() {
    // 🔥 Plus tard : POST backend
    console.log('Commande envoyée:', this.items);
    alert('Commande envoyée (simulation).');
    this.clear();
  }
}

import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../service/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <header class="header">
      <div class="container header-content">
        <h1 class="logo" routerLink="/home">Gestion Stock</h1>
        <nav class="nav">
          <a routerLink="/home" routerLinkActive="active" class="nav-link">Accueil</a>
          <a routerLink="/cart" routerLinkActive="active" class="nav-link btn btn-primary">
            Panier
            <span class="badge" *ngIf="cartCount > 0">{{ cartCount }}</span>
          </a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .header {
      background: white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      position: sticky;
      top: 0;
      z-index: 100;
      padding: 1rem 0;
    }
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary);
      margin: 0;
      cursor: pointer;
    }
    .nav {
      display: flex;
      gap: 1.5rem;
      align-items: center;
    }
    .nav-link {
      text-decoration: none;
      color: var(--text-color);
      font-weight: 500;
      transition: color 0.2s;
    }
    .nav-link:hover, .nav-link.active {
      color: var(--primary);
    }
    .badge {
      background: var(--danger);
      color: white;
      font-size: 0.75rem;
      padding: 0.2em 0.6em;
      border-radius: 99px;
      margin-left: 0.5rem;
    }
  `]
})
export class HeaderComponent {
  cartService = inject(CartService);
  
  get cartCount() {
    return this.cartService.getCount();
  }
}

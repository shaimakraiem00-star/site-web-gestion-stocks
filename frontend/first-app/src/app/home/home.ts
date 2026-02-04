import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h1>Accueil</h1>

    <p>Bienvenue dans l’application de gestion des livres 📚</p>

    <button routerLink="/books">
      Voir les livres
    </button>
    <button routerLink="/users">👤 Users</button>
    <button routerLink="/products">📦 Produits</button>
  `
})
export class HomeComponent {}

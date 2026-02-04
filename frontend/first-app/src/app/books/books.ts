import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, shareReplay } from 'rxjs';
import { BookService, Book } from '../service/book.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
  <div class="page">
    <header class="topbar">
      <div>
        <h1>📚 Mes livres</h1>
        <p class="subtitle">Retrouve et recherche tes livres en un clin d'œil.</p>
      </div>

      <a class="btn" routerLink="/">🏠 Accueil</a>
    </header>

    <section class="card">
      <div class="card-header">
        <div class="stat">
          <span class="stat-label">Total</span>
          <span class="stat-value">{{ (books$ | async)?.length ?? 0 }}</span>
        </div>

        <div class="search">
          <span class="search-icon">🔎</span>
          <input
            class="search-input"
            type="text"
            placeholder="Rechercher (titre, auteur, isbn)…"
            [(ngModel)]="q"
          />
        </div>
      </div>

      <ng-container *ngIf="books$ | async as books; else loading">
        <div class="table-wrap" *ngIf="filtered(books).length > 0; else empty">
          <table class="table">
            <thead>
              <tr>
                <th style="width:45%">Titre</th>
                <th style="width:25%">Auteur</th>
                <th style="width:30%">ISBN</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let b of filtered(books)">
                <td class="title">{{ b.title }}</td>
                <td>{{ b.author }}</td>
                <td class="mono">{{ b.isbn }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ng-template #empty>
          <div class="empty">
            <div class="empty-emoji">🫥</div>
            <div class="empty-title">Aucun résultat</div>
            <div class="empty-text">Essaie une autre recherche.</div>
          </div>
        </ng-template>
      </ng-container>

      <ng-template #loading>
        <div class="loading">
          <div class="spinner"></div>
          <p>Chargement des livres…</p>
        </div>
      </ng-template>
    </section>
  </div>
`


})
export class BooksComponent {
  books$!: Observable<Book[]>;
  q = ''; // ✅ texte de recherche

  constructor(private bookService: BookService) {
    this.books$ = this.bookService.getBooks().pipe(shareReplay(1));
  }

  filtered(books: Book[]): Book[] {
    const v = this.q.trim().toLowerCase();
    if (!v) return books;

    return books.filter(b =>
      (b.title ?? '').toLowerCase().includes(v) ||
      (b.author ?? '').toLowerCase().includes(v) ||
      (b.isbn ?? '').toLowerCase().includes(v)
    );
  }
}


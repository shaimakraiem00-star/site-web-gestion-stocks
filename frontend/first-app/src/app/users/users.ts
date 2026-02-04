import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Observable, shareReplay } from 'rxjs';
import { UserService, User } from '../service/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page">
      <header class="topbar">
        <div>
          <h1>👤 Utilisateurs</h1>
          <p class="subtitle">Liste et recherche des utilisateurs.</p>
        </div>

        <div style="display:flex; gap:10px;">
          <a class="btn" routerLink="/">🏠 Accueil</a>
          <a class="btn" routerLink="/books">📚 Books</a>
        </div>
      </header>

      <section class="card">
        <div class="card-header">
          <div class="stat">
            <span class="stat-label">Total</span>
            <span class="stat-value">{{ (users$ | async)?.length ?? 0 }}</span>
          </div>

          <div class="search">
            <span class="search-icon">🔎</span>
            <input
              class="search-input"
              type="text"
              placeholder="Rechercher (nom, prénom, email)…"
              [(ngModel)]="q"
            />
          </div>
        </div>

        <ng-container *ngIf="users$ | async as users; else loading">
          <div class="table-wrap" *ngIf="filtered(users).length > 0; else empty">
            <table class="table">
              <thead>
                <tr>
                  <th style="width:6%">ID</th>
                  <th style="width:18%">Nom</th>
                  <th style="width:18%">Prénom</th>
                  <th style="width:32%">Email</th>
                  <th style="width:10%">Rôle</th>
                  <th style="width:16%">Créé le</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let u of filtered(users)">
                  <td class="mono">{{ u.id }}</td>
                  <td class="title">{{ u.nom }}</td>
                  <td>{{ u.prenom }}</td>
                  <td class="mono">{{ u.email }}</td>
                  <td>
                    <span class="pill" [class.pill-admin]="u.role === 'ADMIN'">
                      {{ u.role ?? '—' }}
                    </span>
                  </td>
                  <td class="mono">{{ formatDate(u.dateCreation) }}</td>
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
            <p>Chargement des utilisateurs…</p>
          </div>
        </ng-template>
      </section>
    </div>
  `
})
export class UsersComponent {
  users$!: Observable<User[]>;
  q = '';

  constructor(private userService: UserService) {
    this.users$ = this.userService.getUsers().pipe(shareReplay(1));
  }

  filtered(users: User[]): User[] {
    const v = this.q.trim().toLowerCase();
    if (!v) return users;

    return users.filter(u =>
      (u.nom ?? '').toLowerCase().includes(v) ||
      (u.prenom ?? '').toLowerCase().includes(v) ||
      (u.email ?? '').toLowerCase().includes(v)
    );
  }

  formatDate(raw: string): string {
    if (!raw) return '';
    const d = new Date(raw);
    if (isNaN(d.getTime())) return raw;
    return d.toLocaleString();
  }
}

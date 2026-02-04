import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Connexion</h1>

    <form (ngSubmit)="submit()" style="display:flex; flex-direction:column; gap:10px; width:260px;">
      <input [(ngModel)]="email" name="email" placeholder="Email" />
      <input [(ngModel)]="password" name="password" placeholder="Mot de passe" type="password" />
      <button type="submit">Se connecter</button>
    </form>

    <p *ngIf="error" style="color:red">{{ error }}</p>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private router: Router) {}

  submit() {
    // ✅ Pour l'instant : pas de vrai backend login -> on laisse passer
    if (!this.email || !this.password) {
      this.error = 'Email et mot de passe requis';
      return;
    }

    this.router.navigate(['/home']);
  }
}

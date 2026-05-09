import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  motDePasse = '';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  onSubmit(): void {
    this.error = '';
    if (!this.email || !this.motDePasse) {
      this.error = 'Veuillez remplir tous les champs.';
      return;
    }

    this.loading = true;
    this.auth.connexion({ email: this.email, motDePasse: this.motDePasse }).subscribe({
      next: () => {
        // Backend returns plain text on success — store a minimal session stub
        // so the dashboard knows someone is logged in.
        this.auth.saveUser({
          id: 0,
          nom: '',
          prenom: '',
          nomUtilisateur: this.email,
          dateNaissance: '',
          email: this.email,
          telephone: '',
          dateCreation: new Date().toISOString(),
          estActif: true,
          role: 'USER'
        });
        this.router.navigate(['/dashboard']);
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.error = err.error || 'Email ou mot de passe invalide.';
      }
    });
  }
}

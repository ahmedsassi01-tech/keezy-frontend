import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, UserResponse } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  form = {
    nom: '',
    prenom: '',
    nomUtilisateur: '',
    dateNaissance: '',
    email: '',
    telephone: '',
    motDePasse: ''
  };

  loading = false;
  error = '';
  success = '';

  constructor(private auth: AuthService, private router: Router) {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  onSubmit(): void {
    this.error = '';
    this.success = '';
    this.loading = true;

    const payload = {
      ...this.form,
      dateNaissance: this.form.dateNaissance || null
    };

    this.auth.inscription(payload).subscribe({
      next: (user: UserResponse) => {
        this.auth.saveUser(user);
        this.success = 'Compte créé avec succès. Redirection...';
        setTimeout(() => this.router.navigate(['/dashboard']), 1200);
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.error = typeof err.error === 'string' ? err.error : 'Une erreur est survenue.';
      }
    });
  }
}

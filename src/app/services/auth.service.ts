import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface InscriptionPayload {
  nom: string;
  prenom: string;
  nomUtilisateur: string;
  dateNaissance: string | null;
  email: string;
  telephone: string;
  motDePasse: string;
}

export interface ConnexionPayload {
  email: string;
  motDePasse: string;
}

export interface UserResponse {
  id: number;
  nom: string;
  prenom: string;
  nomUtilisateur: string;
  dateNaissance: string;
  email: string;
  telephone: string;
  dateCreation: string;
  estActif: boolean;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly base = 'http://localhost:8080/api/v1';

  constructor(private http: HttpClient) {}

  inscription(data: InscriptionPayload): Observable<UserResponse> {
    return this.http.post<UserResponse>(`${this.base}/inscription`, data);
  }

  connexion(data: ConnexionPayload): Observable<string> {
    return this.http.post(`${this.base}/connexion`, data, { responseType: 'text' });
  }

  saveUser(user: UserResponse): void {
    localStorage.setItem('keezy_user', JSON.stringify(user));
  }

  getUser(): UserResponse | null {
    const raw = localStorage.getItem('keezy_user');
    return raw ? JSON.parse(raw) : null;
  }

  logout(): void {
    localStorage.removeItem('keezy_user');
  }

  isLoggedIn(): boolean {
    return !!this.getUser();
  }
}

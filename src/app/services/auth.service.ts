import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthResponse } from './auth-response';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'https://claimback-api-abhehsgqh7d6ate5.southafricanorth-01.azurewebsites.net/api/Auth';

  login(credentials: {
    email: string;
    password: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      credentials
    );
  }

  register(user: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/register`,
      user
    );
  }

  saveToken(token: string): void {
    localStorage.setItem('claimback_token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('claimback_token');
  }

  logout(): void {
    localStorage.removeItem('claimback_token');
  }



hasValidToken(): boolean {
  const token = this.getToken();

  if (!token) {
    return false;
  }

  try {
    const payload = token.split('.')[1];

    const base64 = payload
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const decodedPayload = atob(base64);

    const tokenData = JSON.parse(decodedPayload);

    if (!tokenData.exp) {
      return false;
    }

    const expiryTime = tokenData.exp * 1000;

    return Date.now() < expiryTime;

  } catch {
    return false;
  }
}

}


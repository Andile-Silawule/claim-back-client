
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthResponse } from './auth-response';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5293/api/Auth';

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
  }): Observable<any> {
    return this.http.post(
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

}

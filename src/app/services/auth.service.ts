import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  async login(username: string, password: string): Promise<void> {
    const credentials = btoa(`${username}:${password}`);
    localStorage.setItem('authHeader', `Basic ${credentials}`);
  }

  getAuthHeader(): string {
    return localStorage.getItem('authHeader') || '';
  }

  logout(): void {
    localStorage.removeItem('authHeader');
  }
}

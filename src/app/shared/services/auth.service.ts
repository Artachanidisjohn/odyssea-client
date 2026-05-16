import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environment';
import { User } from '../models/user.model';
import { AuthResponse } from '../models/auth.models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private authTokenStorageKey = 'authToken';
  private currentUserStorageKey = 'currentUser';
  private apiUrl = environment.apiUrl;

  private http = inject(HttpClient);

  private currentUserSubject = new BehaviorSubject<User | null>(this.loadStoredUser());
  currentUser$ = this.currentUserSubject.asObservable();

  register(name: string, email: string, password: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/auth/register`, {
        name,
        email,
        password,
      })
      .pipe(tap((res) => this.saveSession(res)));
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/auth/login`, {
        email,
        password,
      })
      .pipe(tap((res) => this.saveSession(res)));
  }

  logout(): void {
    localStorage.removeItem(this.authTokenStorageKey);
    localStorage.removeItem(this.currentUserStorageKey);
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.authTokenStorageKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.authTokenStorageKey);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  updateCurrentUser(user: User): void {
    localStorage.setItem(this.currentUserStorageKey, JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  saveSession(response: AuthResponse): void {
    localStorage.setItem(this.authTokenStorageKey, response.token);
    localStorage.setItem(this.currentUserStorageKey, JSON.stringify(response.user));
    this.currentUserSubject.next(response.user);
  }

  loadStoredUser(): User | null {
    const user = localStorage.getItem(this.currentUserStorageKey);
    return user ? JSON.parse(user) : null;
  }
}

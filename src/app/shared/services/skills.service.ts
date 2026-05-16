import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';
import { User } from '../models/user.model';
import { environment } from '../../../environment';

@Injectable({
  providedIn: 'root',
})
export class SkillsService {
  private authService = inject(AuthService);
  private http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  getUserSkills(): string[] {
    return this.authService.getCurrentUser()?.skills ?? [];
  }

  saveSkills(skills: string[]): Observable<User> {
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser) {
      throw new Error('User is not logged in');
    }

    return this.http
      .put<User>(`${this.apiUrl}/users/${currentUser.id}/skills`, { skills })
      .pipe(
        tap((user) => this.authService.updateCurrentUser(user))
      );
  }
}
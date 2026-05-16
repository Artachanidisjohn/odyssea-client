import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { Job } from '../models/job.model';
import { environment } from '../../../environment';

@Injectable({
  providedIn: 'root',
})
export class JobsService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private readonly apiUrl = environment.apiUrl;

  getMatchedJobs(): Observable<Job[]> {
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser) {
      throw new Error('User is not logged in');
    }

    return this.http.get<Job[]>(`${this.apiUrl}/users/${currentUser.id}/jobs/matches`);
  }
}

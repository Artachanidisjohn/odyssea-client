import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

import { Job } from '../../shared/models/job.model';
import { JobsService } from '../../shared/services/jobs.service';

@Component({
  selector: 'app-job-matches',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
  ],
  templateUrl: './jobMatches.component.html',
  styleUrl: './jobMatches.component.scss',
})
export class JobMatchesComponent implements OnInit {
  private jobsService = inject(JobsService);

  matchedJobs: Job[] = [];

  ngOnInit(): void {
    this.loadJobMatches();
  }

  loadJobMatches(): void {
    this.jobsService.getMatchedJobs().subscribe({
      next: (jobs) => {
        this.matchedJobs = jobs;
      },
      error: (error) => {
        console.error('Could not load job matches:', error);
      },
    });
  }
}

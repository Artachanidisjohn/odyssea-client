import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { SkillsService } from '../../shared/services/skills.service';
import { ConfirmLeaveDialogComponent } from '../../shared/dialog/dialog';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatInputModule,
  ],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private skillsService = inject(SkillsService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  skills: string[] = [];
  initialSkills: string[] = [];
  errorMessage = '';
  successMessage = '';
  isSaving = false;

  skillForm = this.fb.group({
    skill: ['', Validators.required],
  });

  get skill() {
    return this.skillForm.controls.skill;
  }

  ngOnInit(): void {
    this.skills = this.skillsService.getUserSkills();
    this.initialSkills = [...this.skills];
  }

  addSkill(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.skillForm.invalid) {
      this.skillForm.markAllAsTouched();
      return;
    }

    const value = this.skill.value?.trim();

    if (!value) {
      return;
    }

    const alreadyExists = this.skills.some((skill) => skill.toLowerCase() === value.toLowerCase());

    if (alreadyExists) {
      this.errorMessage = 'This skill already exists.';
      return;
    }

    this.skills = [...this.skills, value];
    this.skillForm.reset();
  }

  removeSkill(skillToRemove: string): void {
    this.skills = this.skills.filter((skill) => skill !== skillToRemove);
    this.successMessage = '';
  }

  saveSkills(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.isSaving = true;

    this.skillsService.saveSkills(this.skills).subscribe({
      next: () => {
        this.isSaving = false;
        this.successMessage = 'Your skills have been saved.';
        this.initialSkills = [...this.skills];
      },
      error: () => {
        this.isSaving = false;
        this.errorMessage = 'Could not save your skills.';
      },
    });
  }

  saveAndViewMatches(): void {
    this.errorMessage = '';

    if (this.skills.length === 0) {
      this.errorMessage = 'Add at least one skill before viewing matches.';
      return;
    }

    this.skillsService.saveSkills(this.skills).subscribe({
      next: () => {
        this.initialSkills = [...this.skills];
        this.router.navigate(['/jobs']);
      },
      error: () => {
        this.errorMessage = 'Could not save your skills.';
      },
    });
  }

  hasUnsavedChanges(): boolean {
    return JSON.stringify(this.skills) !== JSON.stringify(this.initialSkills);
  }

  goBack(): void {
    if (!this.hasUnsavedChanges()) {
      this.router.navigate(['/dashboard']);
      return;
    }

    const dialogRef = this.dialog.open(ConfirmLeaveDialogComponent, {
      width: '380px',
      maxWidth: '90vw',
      disableClose: true,
      panelClass: 'dark-dialog',
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.router.navigate(['/dashboard']);
      }
    });
  }
}

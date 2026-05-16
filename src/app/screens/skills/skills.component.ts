import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { SkillsService } from '../../shared/services/skills.service';
import { ConfirmLeaveDialogComponent } from '../../shared/dialog/dialog';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatChipsModule, MatIconModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private skillsService = inject(SkillsService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  skills: string[] = [];
  initialSkills: string[] = [];
  errorMessage = '';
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
    this.showSuccessMessage('Skill added successfully.');
  }

  removeSkill(skillToRemove: string): void {
    this.skills = this.skills.filter((skill) => skill !== skillToRemove);
  }

  saveAndViewMatches(): void {
    this.errorMessage = '';
    this.isSaving = true;

    this.skillsService.saveSkills(this.skills).subscribe({
      next: () => {
        this.isSaving = false;
        this.initialSkills = [...this.skills];

        if (this.skills.length === 0) {
          this.showSuccessMessage('Your skills have been updated.');
          return;
        }

        this.router.navigate(['/jobs']);
      },
      error: () => {
        this.isSaving = false;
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

  showSuccessMessage(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: ['success-snackbar'],
    });
  }
}

import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-confirm-leave-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Unsaved changes</h2>

    <mat-dialog-content>
      You have unsaved changes. Are you sure you want to leave?
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-stroked-button [mat-dialog-close]="false">Cancel</button>

      <button mat-flat-button color="primary" [mat-dialog-close]="true">Leave</button>
    </mat-dialog-actions>
  `,
})
export class ConfirmLeaveDialogComponent {}

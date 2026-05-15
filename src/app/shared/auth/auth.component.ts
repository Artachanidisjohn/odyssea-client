import { CommonModule } from '@angular/common';
import { Component, inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss',
})
export class AuthComponent {
  @ViewChild(FormGroupDirective) formDirective!: FormGroupDirective;
  private authService = inject(AuthService);
  private router = inject(Router);
  fb = inject(FormBuilder);

  isRegisterMode = false;
  errorMessage = '';
  hidePassword = true;

  credentialsForm = this.fb.group({
    name: [''],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  get name() {
    return this.credentialsForm.controls.name;
  }

  get email() {
    return this.credentialsForm.controls.email;
  }

  get password() {
    return this.credentialsForm.controls.password;
  }

  toggleMode(): void {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';

    if (this.isRegisterMode) {
      this.name.setValidators([Validators.required]);

      this.password.setValidators([Validators.required, Validators.minLength(8)]);
    } else {
      this.name.clearValidators();

      this.password.setValidators([Validators.required]);
    }

    this.name.updateValueAndValidity();
    this.password.updateValueAndValidity();

    this.formDirective.resetForm({
      name: '',
      email: '',
      password: '',
    });

    this.credentialsForm.markAsPristine();
    this.credentialsForm.markAsUntouched();
    this.credentialsForm.updateValueAndValidity();
  }

  submitCredentials(): void {
    this.errorMessage = '';
    this.credentialsForm.markAllAsTouched();
    if (this.credentialsForm.invalid) {
      return;
    }
    const name = this.credentialsForm.controls.name.value ?? '';
    const email = this.credentialsForm.controls.email.value ?? '';
    const password = this.credentialsForm.controls.password.value ?? '';
    if (!email || !password || (this.isRegisterMode && !name)) {
      return;
    }
    const request = this.isRegisterMode
      ? this.authService.register(name, email, password)
      : this.authService.login(email, password);
    request.subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.errorMessage = this.isRegisterMode
          ? 'Registration failed. Please try again.'
          : 'Invalid email or password.';
      },
    });
  }
}

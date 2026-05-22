import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth, LoginCredentials } from '../../services/auth';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  readonly roles = [
    { label: 'Admin', value: 'Admin' },
    { label: 'General User', value: 'General User' },
  ] as const;

  loading = false;
  showPassword = false;
  errorMessage: string | null = null;

  loginForm!: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder, private auth: Auth, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['', Validators.required],
    });
    // If already authenticated, redirect away from login to the dashboard
    const current = this.auth.getUser();
    if (current) {
      void this.router.navigate(['/dashboard']);
    }
  }

  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }

  get roleControl() {
    return this.loginForm.get('role');
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  async onSubmit(): Promise<void> {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.errorMessage = 'Please fix the highlighted fields before continuing.';
      return;
    }

    this.loading = true;
    this.errorMessage = null;

    const credentials = this.loginForm.value as LoginCredentials;

    try {
      const user = await this.auth.login(credentials);
      // persist user and navigate to dashboard
      localStorage.setItem('mploychek-user', JSON.stringify(user));
      // navigate after successful login
      await this.router.navigate(['/dashboard']);
    } catch (error) {
      this.errorMessage =
        error instanceof Error
          ? error.message
          : 'Login failed. Please try again.';
    } finally {
      // ensure loading state is always cleared
      this.loading = false;
    }
  }
}

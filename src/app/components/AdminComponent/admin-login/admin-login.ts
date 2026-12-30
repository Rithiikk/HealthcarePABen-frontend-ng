
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../services/AdminServise/auth';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css'
})
export class AdminLogin {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  showPassword = false;
  loading = false;
  errorMessage = '';
  successMessage = '';

  loginForm = this.fb.nonNullable.group({
    loginId: ['', Validators.required],
    password: ['', Validators.required]
  });

  onLogin(): void {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const loginData = this.loginForm.getRawValue();

    this.authService.login(loginData)
      .pipe(
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe({

        next: (response) => {

          console.log('Login API Response:', response);

          if (response.success && response.accessToken) {

            // Store authentication tokens
            localStorage.setItem(
              'accessToken',
              response.accessToken
            );

            if (response.refreshToken) {
              localStorage.setItem(
                'refreshToken',
                response.refreshToken
              );
            }

            // Store admin details
            localStorage.setItem(
              'username',
              response.username ?? ''
            );

            localStorage.setItem(
              'role',
              response.role ?? ''
            );

            localStorage.setItem(
              'lastLoginAt',
              response.lastLoginAt ?? ''
            );

            this.successMessage = 'Login successful.';

            this.router.navigate(['/dashboard']).then(
              (navigated) => {

                console.log('Dashboard navigation:', navigated);

                if (!navigated) {
                  this.errorMessage =
                    'Login successful, but dashboard navigation failed. Check app.routes.ts.';
                }

              }
            );

          } else {

            this.errorMessage =
              response.message || 'Invalid Login ID or password.';

            alert(this.errorMessage);
          }
        },

        error: (error) => {

          this.errorMessage =
            error.error?.message ||
            'Login failed. Please try again.';

          alert(this.errorMessage);

          console.error('Login API Error:', error);
        }

      });
  }

  openForgotPassword(): void {
    this.router.navigate(['/password-recovery']);
  }
}

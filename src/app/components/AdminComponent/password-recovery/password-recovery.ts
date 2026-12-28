import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/AdminServise/auth';

type RecoveryScreen = 'forgot' | 'otp' | 'newPassword';

@Component({
  selector: 'app-password-recovery',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './password-recovery.html',
  styleUrl: './password-recovery.css'
})
export class PasswordRecovery {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  // UI state (signals, so the view updates after async callbacks)
  screen = signal<RecoveryScreen>('forgot');
  loading = signal(false);
  errorMessage = signal('');
  successMessage = signal('');
  showPassword = signal(false);
  showConfirmPassword = signal(false);

  // Plain data (not displayed reactively except email in OTP screen)
  email = signal('');
  private resetToken = '';

  forgotForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]]
  });

  otpForm = this.fb.nonNullable.group({
    otp: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]]
  });

  passwordForm = this.fb.nonNullable.group(
    {
      newPassword: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          // at least 1 lowercase, 1 uppercase, 1 digit, 1 special character
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/)
        ]
      ],
      confirmPassword: ['', Validators.required]
    },
    { validators: PasswordRecovery.passwordMatchValidator }
  );

  private static passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('newPassword')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (!password || !confirmPassword) {
      return null;
    }

    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  // Step 1: send OTP
  sendOtp(): void {
    if (this.forgotForm.invalid) {
      this.forgotForm.markAllAsTouched();
      return;
    }

    this.email.set(this.forgotForm.getRawValue().email.trim());
    this.requestOtp();
  }

  // Resend OTP from the OTP screen
  resendOtp(): void {
    this.requestOtp();
  }

  private requestOtp(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.authService.sendOtp(this.email()).subscribe({
      next: (response) => {
        this.loading.set(false);

        if (response.success === false) {
          this.errorMessage.set(response.message || 'Unable to send OTP.');
          return;
        }

        this.otpForm.reset();
        this.screen.set('otp');
        this.successMessage.set(response.message || 'OTP sent successfully.');
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMessage.set(error.error?.message || 'Unable to send OTP.');
        console.error('Send OTP Error:', error);
      }
    });
  }

  // Step 2: verify OTP
  verifyOtp(): void {
    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.authService
      .verifyOtp({
        email: this.email(),
        otp: this.otpForm.getRawValue().otp
      })
      .subscribe({
        next: (response) => {
          this.loading.set(false);

          if (response.success && response.resetToken) {
            this.resetToken = response.resetToken;
            this.screen.set('newPassword');
            this.successMessage.set('OTP verified successfully.');
          } else {
            this.errorMessage.set(response.message || 'Invalid or expired OTP.');
          }
        },
        error: (error) => {
          this.loading.set(false);
          this.errorMessage.set(error.error?.message || 'OTP verification failed.');
          console.error('Verify OTP Error:', error);
        }
      });
  }

  // Step 3: reset password
  resetPassword(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    if (!this.resetToken) {
      this.errorMessage.set('Your reset session has expired. Please start again.');
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const data = this.passwordForm.getRawValue();

    this.authService
      .resetPassword({
        email: this.email(),
        resetToken: this.resetToken,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword
      })
      .subscribe({
        next: (response) => {
          this.loading.set(false);

          if (response.success) {
            this.resetToken = '';
            this.router.navigate(['/password-reset-success']);
          } else {
            this.errorMessage.set(response.message || 'Password reset failed.');
          }
        },
        error: (error) => {
          this.loading.set(false);
          this.errorMessage.set(error.error?.message || 'Unable to reset password.');
          console.error('Reset Password Error:', error);
        }
      });
  }

  backToLogin(): void {
    this.router.navigate(['/login']);
  }

  backToForgotPassword(): void {
    this.screen.set('forgot');
    this.errorMessage.set('');
    this.successMessage.set('');
  }
}
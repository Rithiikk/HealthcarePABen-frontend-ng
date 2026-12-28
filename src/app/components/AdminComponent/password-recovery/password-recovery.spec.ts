
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi, describe, it, expect, beforeEach } from 'vitest';

import { PasswordRecovery } from './password-recovery';
import { AuthService } from '../../../services/AdminServise/auth';

describe('PasswordRecovery', () => {
  let component: PasswordRecovery;
  let fixture: ComponentFixture<PasswordRecovery>;

  let authService: {
    sendOtp: ReturnType<typeof vi.fn>;
    verifyOtp: ReturnType<typeof vi.fn>;
    resetPassword: ReturnType<typeof vi.fn>;
  };

  let router: {
    navigate: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    authService = {
      sendOtp: vi.fn(),
      verifyOtp: vi.fn(),
      resetPassword: vi.fn()
    };

    router = {
      navigate: vi.fn().mockResolvedValue(true)
    };

    await TestBed.configureTestingModule({
      imports: [PasswordRecovery],
      providers: [
        { provide: AuthService, useValue: authService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PasswordRecovery);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // Component initialization

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display forgot password screen initially', () => {
    expect(component.screen()).toBe('forgot');
  });

  it('should initialize loading as false', () => {
    expect(component.loading()).toBe(false);
  });

  // Forgot password validation

  it('should mark email as required', () => {
    component.forgotForm.setValue({ email: '' });

    expect(component.forgotForm.invalid).toBe(true);
  });

  it('should reject invalid email format', () => {
    component.forgotForm.setValue({
      email: 'invalid-email'
    });

    expect(component.forgotForm.invalid).toBe(true);
  });

  // Send OTP

  it('should send OTP successfully', () => {
    authService.sendOtp.mockReturnValue(
      of({
        success: true,
        message: 'OTP sent successfully.'
      })
    );

    component.forgotForm.setValue({
      email: 'admin@example.com'
    });

    component.sendOtp();

    expect(authService.sendOtp).toHaveBeenCalledWith(
      'admin@example.com'
    );

    expect(component.screen()).toBe('otp');
    expect(component.successMessage()).toBe(
      'OTP sent successfully.'
    );
    expect(component.loading()).toBe(false);
  });

  it('should display error when OTP sending fails', () => {
    authService.sendOtp.mockReturnValue(
      throwError(() => ({
        error: { message: 'Unable to send OTP.' }
      }))
    );

    component.forgotForm.setValue({
      email: 'admin@example.com'
    });

    component.sendOtp();

    expect(component.errorMessage()).toBe('Unable to send OTP.');
    expect(component.loading()).toBe(false);
  });

  it('should display backend message when OTP sending returns failure', () => {
    authService.sendOtp.mockReturnValue(
      of({
        success: false,
        message: 'OTP request limit reached.'
      })
    );

    component.forgotForm.setValue({
      email: 'admin@example.com'
    });

    component.sendOtp();

    expect(component.errorMessage()).toBe(
      'OTP request limit reached.'
    );

    expect(component.screen()).toBe('forgot');
  });

  // OTP validation

  it('should reject empty OTP', () => {
    component.otpForm.setValue({ otp: '' });

    expect(component.otpForm.invalid).toBe(true);
  });

  it('should reject OTP with fewer than six digits', () => {
    component.otpForm.setValue({ otp: '12345' });

    expect(component.otpForm.invalid).toBe(true);
  });

  it('should reject OTP containing non-numeric characters', () => {
    component.otpForm.setValue({ otp: '12AB56' });

    expect(component.otpForm.invalid).toBe(true);
  });

  // Verify OTP

  it('should verify OTP successfully', () => {
    authService.verifyOtp.mockReturnValue(
      of({
        success: true,
        message: 'OTP verified successfully.',
        resetToken: 'test-reset-token'
      })
    );

    component.email.set('admin@example.com');
    component.otpForm.setValue({ otp: '123456' });

    component.verifyOtp();

    expect(authService.verifyOtp).toHaveBeenCalledWith({
      email: 'admin@example.com',
      otp: '123456'
    });

    expect(component.screen()).toBe('newPassword');
    expect(component.successMessage()).toBe(
      'OTP verified successfully.'
    );
    expect(component.loading()).toBe(false);
  });

  it('should display error for incorrect OTP', () => {
    authService.verifyOtp.mockReturnValue(
      of({
        success: false,
        message: 'Invalid or expired OTP.'
      })
    );

    component.email.set('admin@example.com');
    component.otpForm.setValue({ otp: '123456' });

    component.verifyOtp();

    expect(component.errorMessage()).toBe(
      'Invalid or expired OTP.'
    );
  });

  it('should display error when OTP verification API fails', () => {
    authService.verifyOtp.mockReturnValue(
      throwError(() => ({
        error: { message: 'OTP verification failed.' }
      }))
    );

    component.email.set('admin@example.com');
    component.otpForm.setValue({ otp: '123456' });

    component.verifyOtp();

    expect(component.errorMessage()).toBe(
      'OTP verification failed.'
    );

    expect(component.loading()).toBe(false);
  });

  // Password validation

  it('should reject password mismatch', () => {
    component.passwordForm.setValue({
      newPassword: 'Password@123',
      confirmPassword: 'Password@456'
    });

    expect(
      component.passwordForm.hasError('passwordMismatch')
    ).toBe(true);
  });

  it('should reject password shorter than eight characters', () => {
    component.passwordForm.setValue({
      newPassword: 'Pass@12',
      confirmPassword: 'Pass@12'
    });

    expect(component.passwordForm.invalid).toBe(true);
  });

  it('should reject password without required complexity', () => {
    component.passwordForm.setValue({
      newPassword: 'password123',
      confirmPassword: 'password123'
    });

    expect(component.passwordForm.invalid).toBe(true);
  });

  // Reset password

  it('should reset password successfully', () => {
    authService.resetPassword.mockReturnValue(
      of({
        success: true,
        message: 'Password reset successfully.'
      })
    );

    component.email.set('admin@example.com');
    component['resetToken'] = 'test-reset-token';

    component.passwordForm.setValue({
      newPassword: 'Password@123',
      confirmPassword: 'Password@123'
    });

    component.resetPassword();

    expect(authService.resetPassword).toHaveBeenCalledWith({
      email: 'admin@example.com',
      resetToken: 'test-reset-token',
      newPassword: 'Password@123',
      confirmPassword: 'Password@123'
    });

    expect(router.navigate).toHaveBeenCalledWith([
      '/password-reset-success'
    ]);

    expect(component.loading()).toBe(false);
  });

  it('should prevent password reset without reset token', () => {
    component.email.set('admin@example.com');

    component.passwordForm.setValue({
      newPassword: 'Password@123',
      confirmPassword: 'Password@123'
    });

    component.resetPassword();

    expect(authService.resetPassword).not.toHaveBeenCalled();

    expect(component.errorMessage()).toBe(
      'Your reset session has expired. Please start again.'
    );
  });

  it('should display error when password reset API fails', () => {
    authService.resetPassword.mockReturnValue(
      throwError(() => ({
        error: { message: 'Unable to reset password.' }
      }))
    );

    component.email.set('admin@example.com');
    component['resetToken'] = 'test-reset-token';

    component.passwordForm.setValue({
      newPassword: 'Password@123',
      confirmPassword: 'Password@123'
    });

    component.resetPassword();

    expect(component.errorMessage()).toBe(
      'Unable to reset password.'
    );

    expect(component.loading()).toBe(false);
  });

  // Resend OTP

  it('should resend OTP successfully', () => {
    authService.sendOtp.mockReturnValue(
      of({
        success: true,
        message: 'OTP resent successfully.'
      })
    );

    component.email.set('admin@example.com');
    component.resendOtp();

    expect(authService.sendOtp).toHaveBeenCalledWith(
      'admin@example.com'
    );

    expect(component.screen()).toBe('otp');
    expect(component.successMessage()).toBe(
      'OTP resent successfully.'
    );
  });

  // Navigation

  it('should navigate back to login', () => {
    component.backToLogin();

    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('should return to forgot password screen', () => {
    component.screen.set('otp');
    component.errorMessage.set('Test error');
    component.successMessage.set('Test success');

    component.backToForgotPassword();

    expect(component.screen()).toBe('forgot');
    expect(component.errorMessage()).toBe('');
    expect(component.successMessage()).toBe('');
  });
});

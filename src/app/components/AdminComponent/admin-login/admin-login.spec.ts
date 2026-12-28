
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi, describe, it, expect, beforeEach } from 'vitest';

import { AdminLogin } from './admin-login';
import { AuthService } from '../../../services/AdminServise/auth';

describe('AdminLogin', () => {
  let component: AdminLogin;
  let fixture: ComponentFixture<AdminLogin>;

  let authService: {
    login: ReturnType<typeof vi.fn>;
  };

  let router: {
    navigate: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    authService = {
      login: vi.fn()
    };

    router = {
      navigate: vi.fn().mockResolvedValue(true)
    };

    await TestBed.configureTestingModule({
      imports: [AdminLogin],
      providers: [
        { provide: AuthService, useValue: authService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminLogin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the login form', () => {
    expect(component.loginForm).toBeTruthy();
    expect(component.loginForm.get('username')).toBeTruthy();
    expect(component.loginForm.get('password')).toBeTruthy();
  });

  it('should show validation errors when login form is empty', () => {
    component.onLogin();

    expect(component.loginForm.invalid).toBe(true);
    expect(component.loginForm.get('username')?.touched).toBe(true);
    expect(component.loginForm.get('password')?.touched).toBe(true);
    expect(authService.login).not.toHaveBeenCalled();
  });

  it('should login successfully and navigate to dashboard', () => {
    authService.login.mockReturnValue(
      of({
        success: true,
        message: 'Login successful.',
        accessToken: 'test-access-token',
        refreshToken: 'test-refresh-token'
      })
    );

    component.loginForm.setValue({
      username: 'admin',
      password: 'Password@123'
    });

    component.onLogin();

    expect(authService.login).toHaveBeenCalledWith({
      username: 'admin',
      password: 'Password@123'
    });

    expect(localStorage.getItem('accessToken')).toBe(
      'test-access-token'
    );

    expect(localStorage.getItem('refreshToken')).toBe(
      'test-refresh-token'
    );

    expect(router.navigate).toHaveBeenCalledWith(['/dashboard']);
    expect(component.successMessage).toBe('Login successful.');
    expect(component.loading).toBe(false);
  });

  it('should show error for invalid login credentials', () => {
    authService.login.mockReturnValue(
      of({
        success: false,
        message: 'Invalid username or password.'
      })
    );

    component.loginForm.setValue({
      username: 'admin',
      password: 'wrongpassword'
    });

    component.onLogin();

    expect(component.errorMessage).toBe(
      'Invalid username or password.'
    );

    expect(router.navigate).not.toHaveBeenCalled();
    expect(component.loading).toBe(false);
  });

  it('should handle login API error', () => {
    authService.login.mockReturnValue(
      throwError(() => ({
        error: {
          message: 'Login failed. Please try again.'
        }
      }))
    );

    component.loginForm.setValue({
      username: 'admin',
      password: 'Password@123'
    });

    component.onLogin();

    expect(component.errorMessage).toBe(
      'Login failed. Please try again.'
    );

    expect(component.loading).toBe(false);
  });

  it('should navigate to password recovery', () => {
    component.openForgotPassword();

    expect(router.navigate).toHaveBeenCalledWith([
      '/password-recovery'
    ]);
  });

  it('should hide loading after login response', () => {
    authService.login.mockReturnValue(
      of({
        success: false,
        message: 'Invalid credentials.'
      })
    );

    component.loginForm.setValue({
      username: 'admin',
      password: 'wrongpassword'
    });

    component.onLogin();

    expect(component.loading).toBe(false);
  });
});

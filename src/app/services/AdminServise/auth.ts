
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// API Response Interface
export interface AuthResponse {
  success: boolean;
  message?: string;

  accessToken?: string;
  refreshToken?: string;
  accessTokenExpiry?: string;
  resetToken?: string;

  // Admin details
  username?: string;
  role?: string;
  lastLoginAt?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7197/api/auth';

  // Admin Login using LoginId and Password
  login(data: {
    loginId: string;
    password: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      data
    );
  }

  // Forgot Password - Send OTP
  sendOtp(email: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/forgot-password`,
      { email }
    );
  }

  // Verify OTP
  verifyOtp(data: {
    email: string;
    otp: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/verify-otp`,
      data
    );
  }

  // Reset Password
  resetPassword(data: {
    email: string;
    resetToken: string;
    newPassword: string;
    confirmPassword: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/reset-password`,
      data
    );
  }
}

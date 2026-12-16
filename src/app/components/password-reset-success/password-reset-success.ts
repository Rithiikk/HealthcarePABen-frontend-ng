import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-password-reset-success',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './password-reset-success.html',
  styleUrl: './password-reset-success.css'
})
export class PasswordResetSuccess {}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './reset-password.html',
  styleUrls: ['./reset-password.css']
})
export class ResetPassword {

  resetForm: FormGroup;
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.resetForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {

    this.resetForm.markAllAsTouched();

    if (this.resetForm.invalid) {
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const email = this.resetForm.value.email;
    const newPassword = this.resetForm.value.newPassword;

    this.authService.resetPassword(email, newPassword).subscribe({

      next: (response: any) => {
        this.loading = false;

        this.successMessage = response || "Password reset successfully!";
        this.errorMessage = '';

        this.resetForm.reset();

        // 2 sec baad login page
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },

      error: (error) => {
        this.loading = false;

        this.successMessage = '';

        if (error?.error) {
          this.errorMessage = error.error;
        } else {
          this.errorMessage = "Something went wrong. Please try again.";
        }

        console.error("Reset Error:", error);
      }

    });
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
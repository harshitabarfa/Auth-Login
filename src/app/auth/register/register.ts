import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './register.html'
})
export class Register {

  registerForm: any;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      role: ['USER']
    });
  }

  onRegister() {

    if (this.registerForm.invalid) return;

    this.loading = true;

    const formData = this.registerForm.value;

    console.log("Sending Role:", formData.role);  // 🔍 Check in console

    this.authService.register(formData).subscribe({
      next: () => {

        this.loading = false;

        Swal.fire({
          icon: 'success',
          title: 'Account Created',
          text: 'Now login with your credentials',
          confirmButtonColor: '#2563eb',
          heightAuto: false
        });

        this.router.navigate(['/login']);
      },
      error: () => {

        this.loading = false;

        Swal.fire({
          icon: 'error',
          title: 'Registration Failed',
          confirmButtonColor: '#2563eb',
          heightAuto: false
        });
      }
    });
  }
}
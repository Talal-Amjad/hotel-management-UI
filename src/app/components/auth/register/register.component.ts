import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  credentials = {
    username: '',
    email: '',
    password: ''
  };

  confirmPassword = '';
  submitted = false;
  errorMessage = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.loading = true;

    // Validate passwords match
    if (this.credentials.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      this.loading = false;
      return;
    }

    // Call backend API
    this.authService.register(
      this.credentials.username,
      this.credentials.email,
      this.credentials.password
    ).subscribe({
      next: (response) => {
        console.log('Registration successful:', response);
        alert(response.message || 'Registration successful! Please login.');
        this.router.navigate(['/login']);
        this.loading = false;
      },
      error: (error) => {
        console.error('Registration error:', error);
        this.errorMessage = error.message || 'Registration failed. Please try again.';
        this.loading = false;
      }
    });
  }
}
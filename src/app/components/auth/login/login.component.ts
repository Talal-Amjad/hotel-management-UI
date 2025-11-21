import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = {
    username: '',
    password: ''
  };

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

    // Call backend API
    this.authService.login(this.credentials.username, this.credentials.password).subscribe({
      next: (user) => {
        console.log('Login successful:', user);
        alert('Login successful! Welcome ' + user.username);
        this.router.navigate(['/']);
        this.loading = false;
        // Reload to update navbar
        window.location.reload();
      },
      error: (error) => {
        console.error('Login error:', error);
        this.errorMessage = error.message || 'Invalid username or password';
        this.loading = false;
      }
    });
  }
}
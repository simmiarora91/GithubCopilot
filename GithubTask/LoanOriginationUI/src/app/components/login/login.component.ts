import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  pin: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onPinInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.pin = input.value.replace(/\D/g, '').substring(0, 4);
    input.value = this.pin;
  }

  onSubmit(): void {
    if (this.pin.length !== 4) {
      this.errorMessage = 'Please enter a 4-digit PIN';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login({ pin: this.pin }).subscribe({
      next: (response) => {
        if (response.success) {
          this.router.navigate(['/customer-search']);
        } else {
          this.errorMessage = response.message;
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Login failed. Please try again.';
        this.isLoading = false;
      }
    });
  }
}

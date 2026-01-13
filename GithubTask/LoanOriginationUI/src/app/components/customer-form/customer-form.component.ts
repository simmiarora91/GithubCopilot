import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-customer-form',
  templateUrl: './customer-form.component.html',
  styleUrls: ['./customer-form.component.css']
})
export class CustomerFormComponent {
  customerForm = {
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    address: '',
    phoneNumber: '',
    email: ''
  };
  
  isSubmitting: boolean = false;
  errorMessage: string = '';

  constructor(
    private customerService: CustomerService,
    private router: Router
  ) {}

  isFormValid(): boolean {
    return !!(
      this.customerForm.firstName &&
      this.customerForm.lastName &&
      this.customerForm.dateOfBirth &&
      this.customerForm.address &&
      this.customerForm.phoneNumber &&
      this.customerForm.email &&
      this.isValidEmail(this.customerForm.email)
    );
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  onSubmit(): void {
    if (!this.isFormValid()) {
      this.errorMessage = 'Please fill in all fields correctly.';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const request = {
      ...this.customerForm,
      dateOfBirth: new Date(this.customerForm.dateOfBirth)
    };

    this.customerService.createCustomer(request).subscribe({
      next: (customer) => {
        this.customerService.cacheCustomer(customer);
        this.router.navigate(['/employment-form', customer.id]);
      },
      error: (error) => {
        this.errorMessage = 'Failed to create customer. Please try again.';
        this.isSubmitting = false;
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/customer-search']);
  }
}

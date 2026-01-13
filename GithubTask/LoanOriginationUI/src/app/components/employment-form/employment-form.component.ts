import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmploymentService } from '../../services/employment.service';

@Component({
  selector: 'app-employment-form',
  templateUrl: './employment-form.component.html',
  styleUrls: ['./employment-form.component.css']
})
export class EmploymentFormComponent implements OnInit {
  customerId: number = 0;
  employmentForm = {
    companyName: '',
    netIncome: 0,
    lastSalaryDate: ''
  };
  
  isSubmitting: boolean = false;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employmentService: EmploymentService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.customerId = +params['customerId'];
      if (!this.customerId) {
        this.router.navigate(['/customer-search']);
      }
    });
  }

  isFormValid(): boolean {
    return !!(
      this.employmentForm.companyName &&
      this.employmentForm.netIncome > 0 &&
      this.employmentForm.lastSalaryDate
    );
  }

  onSubmit(): void {
    if (!this.isFormValid()) {
      this.errorMessage = 'Please fill in all fields correctly.';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const request = {
      customerId: this.customerId,
      companyName: this.employmentForm.companyName,
      netIncome: this.employmentForm.netIncome,
      lastSalaryDate: new Date(this.employmentForm.lastSalaryDate)
    };

    this.employmentService.createEmployment(request).subscribe({
      next: (employment) => {
        this.router.navigate(['/loan-application', this.customerId], {
          state: { netIncome: employment.netIncome }
        });
      },
      error: (error) => {
        this.errorMessage = 'Failed to save employment details. Please try again.';
        this.isSubmitting = false;
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/customer-search']);
  }
}

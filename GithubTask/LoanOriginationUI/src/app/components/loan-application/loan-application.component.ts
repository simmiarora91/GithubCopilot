import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoanService } from '../../services/loan.service';
import { EmploymentService } from '../../services/employment.service';

@Component({
  selector: 'app-loan-application',
  templateUrl: './loan-application.component.html',
  styleUrls: ['./loan-application.component.css']
})
export class LoanApplicationComponent implements OnInit {
  customerId: number = 0;
  netIncome: number = 0;
  suggestedAmount: number = 0;
  maxAllowedAmount: number = 0;
  loanAmount: number = 0;
  notes: string = '';
  
  isCalculating: boolean = false;
  isSubmitting: boolean = false;
  errorMessage: string = '';
  hasCalculated: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private loanService: LoanService,
    private employmentService: EmploymentService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.netIncome = navigation.extras.state['netIncome'];
    }
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.customerId = +params['customerId'];
      if (!this.customerId) {
        this.router.navigate(['/customer-search']);
        return;
      }

      if (!this.netIncome) {
        this.loadEmploymentData();
      } else {
        this.calculateLoan();
      }
    });
  }

  loadEmploymentData(): void {
    this.employmentService.getActiveEmployment(this.customerId).subscribe({
      next: (employment) => {
        this.netIncome = employment.netIncome;
        this.calculateLoan();
      },
      error: (error) => {
        this.errorMessage = 'Could not load employment data.';
      }
    });
  }

  calculateLoan(): void {
    this.isCalculating = true;
    this.loanService.calculateLoanAmount({ netIncome: this.netIncome }).subscribe({
      next: (calculation) => {
        this.suggestedAmount = calculation.suggestedAmount;
        this.maxAllowedAmount = calculation.maxAllowedAmount;
        this.loanAmount = calculation.suggestedAmount;
        this.hasCalculated = true;
        this.isCalculating = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to calculate loan amount.';
        this.isCalculating = false;
      }
    });
  }

  onLoanAmountChange(): void {
    if (this.loanAmount > this.maxAllowedAmount) {
      this.errorMessage = `Loan amount cannot exceed $${this.maxAllowedAmount.toFixed(2)}`;
    } else {
      this.errorMessage = '';
    }
  }

  isFormValid(): boolean {
    return this.loanAmount > 0 && this.loanAmount <= this.maxAllowedAmount;
  }

  onSubmit(): void {
    if (!this.isFormValid()) {
      this.errorMessage = 'Please enter a valid loan amount.';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const request = {
      customerId: this.customerId,
      loanAmount: this.loanAmount,
      netIncome: this.netIncome,
      notes: this.notes || undefined
    };

    this.loanService.createLoan(request).subscribe({
      next: (loan) => {
        this.router.navigate(['/loan-history', this.customerId]);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to submit loan application.';
        this.isSubmitting = false;
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/customer-search']);
  }
}

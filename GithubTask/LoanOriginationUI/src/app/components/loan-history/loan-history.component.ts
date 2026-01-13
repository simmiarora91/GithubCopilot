import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoanService } from '../../services/loan.service';
import { CustomerLoanHistory } from '../../models/loan-models';

@Component({
  selector: 'app-loan-history',
  templateUrl: './loan-history.component.html',
  styleUrls: ['./loan-history.component.css']
})
export class LoanHistoryComponent implements OnInit {
  customerId: number = 0;
  loanHistory: CustomerLoanHistory | null = null;
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private loanService: LoanService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.customerId = +params['customerId'];
      if (!this.customerId) {
        this.router.navigate(['/customer-search']);
        return;
      }
      this.loadLoanHistory();
    });
  }

  loadLoanHistory(): void {
    // Check cache first
    const cached = this.loanService.getCachedLoanHistory(this.customerId);
    if (cached) {
      this.loanHistory = cached;
      this.isLoading = false;
      return;
    }

    this.isLoading = true;
    this.loanService.getCustomerLoanHistory(this.customerId).subscribe({
      next: (history) => {
        this.loanHistory = history;
        this.loanService.cacheLoanHistory(this.customerId, history);
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load loan history.';
        this.isLoading = false;
      }
    });
  }

  onApplyNewLoan(): void {
    if (this.loanHistory?.employments && this.loanHistory.employments.length > 0) {
      const activeEmployment = this.loanHistory.employments.find(e => e.isActive);
      if (activeEmployment) {
        this.router.navigate(['/loan-application', this.customerId], {
          state: { netIncome: activeEmployment.netIncome }
        });
      } else {
        this.router.navigate(['/employment-form', this.customerId]);
      }
    } else {
      this.router.navigate(['/employment-form', this.customerId]);
    }
  }

  onBackToSearch(): void {
    this.router.navigate(['/customer-search']);
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'pending': return 'status-pending';
      case 'approved': return 'status-approved';
      case 'rejected': return 'status-rejected';
      case 'disbursed': return 'status-disbursed';
      default: return 'status-default';
    }
  }
}

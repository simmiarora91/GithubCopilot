import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CustomerService } from '../../services/customer.service';
import { Customer, Employee } from '../../models/loan-models';

@Component({
  selector: 'app-customer-search',
  templateUrl: './customer-search.component.html',
  styleUrls: ['./customer-search.component.css']
})
export class CustomerSearchComponent implements OnInit {
  currentEmployee: Employee | null = null;
  searchForm = {
    firstName: '',
    lastName: '',
    dateOfBirth: ''
  };
  searchResults: Customer[] = [];
  isSearching: boolean = false;
  hasSearched: boolean = false;

  constructor(
    private authService: AuthService,
    private customerService: CustomerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentEmployee = this.authService.getCurrentEmployee();
    if (!this.currentEmployee) {
      this.router.navigate(['/login']);
    }
  }

  onSearch(): void {
    if (!this.searchForm.firstName && !this.searchForm.lastName && !this.searchForm.dateOfBirth) {
      return;
    }

    this.isSearching = true;
    const searchRequest: any = {
      firstName: this.searchForm.firstName || undefined,
      lastName: this.searchForm.lastName || undefined,
      dateOfBirth: this.searchForm.dateOfBirth ? new Date(this.searchForm.dateOfBirth) : undefined
    };

    this.customerService.searchCustomers(searchRequest).subscribe({
      next: (results) => {
        this.searchResults = results;
        this.hasSearched = true;
        this.isSearching = false;
      },
      error: (error) => {
        console.error('Search failed:', error);
        this.isSearching = false;
        this.hasSearched = true;
      }
    });
  }

  onSelectCustomer(customer: Customer): void {
    this.customerService.cacheCustomer(customer);
    this.router.navigate(['/loan-history', customer.id]);
  }

  onAddNewCustomer(): void {
    this.router.navigate(['/customer-form']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

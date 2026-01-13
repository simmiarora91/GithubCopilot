import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  Loan, 
  LoanCalculationRequest, 
  LoanCalculationResponse, 
  CreateLoanRequest,
  CustomerLoanHistory 
} from '../models/loan-models';

@Injectable({
  providedIn: 'root'
})
export class LoanService {
  private apiUrl = 'http://localhost:5000/api/loans';
  private loanHistoryCache: Map<number, CustomerLoanHistory> = new Map();

  constructor(private http: HttpClient) {}

  calculateLoanAmount(request: LoanCalculationRequest): Observable<LoanCalculationResponse> {
    return this.http.post<LoanCalculationResponse>(`${this.apiUrl}/calculate`, request);
  }

  createLoan(request: CreateLoanRequest): Observable<Loan> {
    return this.http.post<Loan>(this.apiUrl, request);
  }

  getCustomerLoanHistory(customerId: number): Observable<CustomerLoanHistory> {
    return this.http.get<CustomerLoanHistory>(`${this.apiUrl}/customer/${customerId}/history`);
  }

  getAllLoans(): Observable<Loan[]> {
    return this.http.get<Loan[]>(this.apiUrl);
  }

  cacheLoanHistory(customerId: number, history: CustomerLoanHistory): void {
    this.loanHistoryCache.set(customerId, history);
  }

  getCachedLoanHistory(customerId: number): CustomerLoanHistory | undefined {
    return this.loanHistoryCache.get(customerId);
  }
}

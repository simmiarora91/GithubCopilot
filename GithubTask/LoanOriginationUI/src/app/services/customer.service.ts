import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer, CustomerSearchRequest, CreateCustomerRequest } from '../models/loan-models';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = 'http://localhost:5000/api/customers';
  private customerCache: Map<number, Customer> = new Map();

  constructor(private http: HttpClient) {}

  searchCustomers(request: CustomerSearchRequest): Observable<Customer[]> {
    return this.http.post<Customer[]>(`${this.apiUrl}/search`, request);
  }

  getCustomer(id: number): Observable<Customer> {
    // Check cache first
    if (this.customerCache.has(id)) {
      return new Observable(observer => {
        const customer = this.customerCache.get(id);
        if (customer) {
          observer.next(customer);
        }
        observer.complete();
      });
    }
    return this.http.get<Customer>(`${this.apiUrl}/${id}`);
  }

  createCustomer(request: CreateCustomerRequest): Observable<Customer> {
    return this.http.post<Customer>(this.apiUrl, request);
  }

  cacheCustomer(customer: Customer): void {
    this.customerCache.set(customer.id, customer);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employment, CreateEmploymentRequest } from '../models/loan-models';

@Injectable({
  providedIn: 'root'
})
export class EmploymentService {
  private apiUrl = 'http://localhost:5000/api/employment';

  constructor(private http: HttpClient) {}

  createEmployment(request: CreateEmploymentRequest): Observable<Employment> {
    return this.http.post<Employment>(this.apiUrl, request);
  }

  getActiveEmployment(customerId: number): Observable<Employment> {
    return this.http.get<Employment>(`${this.apiUrl}/customer/${customerId}`);
  }
}

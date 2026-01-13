import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LoginRequest, LoginResponse, Employee } from '../models/loan-models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5000/api/auth';
  private currentEmployeeSubject = new BehaviorSubject<Employee | null>(null);
  public currentEmployee$ = this.currentEmployeeSubject.asObservable();

  constructor(private http: HttpClient) {
    const storedEmployee = localStorage.getItem('currentEmployee');
    if (storedEmployee) {
      this.currentEmployeeSubject.next(JSON.parse(storedEmployee));
    }
  }

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, request).pipe(
      tap(response => {
        if (response.success && response.employee) {
          localStorage.setItem('currentEmployee', JSON.stringify(response.employee));
          this.currentEmployeeSubject.next(response.employee);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('currentEmployee');
    this.currentEmployeeSubject.next(null);
  }

  isAuthenticated(): boolean {
    return this.currentEmployeeSubject.value !== null;
  }

  getCurrentEmployee(): Employee | null {
    return this.currentEmployeeSubject.value;
  }
}

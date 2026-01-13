export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

export interface LoginRequest {
  pin: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  employee?: Employee;
}

export interface Customer {
  id: number;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  address: string;
  phoneNumber: string;
  email: string;
  createdDate: Date;
}

export interface CustomerSearchRequest {
  firstName?: string;
  lastName?: string;
  dateOfBirth?: Date;
}

export interface CreateCustomerRequest {
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  address: string;
  phoneNumber: string;
  email: string;
}

export interface Employment {
  id: number;
  customerId: number;
  companyName: string;
  netIncome: number;
  lastSalaryDate: Date;
  isActive: boolean;
}

export interface CreateEmploymentRequest {
  customerId: number;
  companyName: string;
  netIncome: number;
  lastSalaryDate: Date;
}

export interface Loan {
  id: number;
  customerId: number;
  loanAmount: number;
  suggestedAmount: number;
  maxAllowedAmount: number;
  netIncome: number;
  status: string;
  applicationDate: Date;
  approvalDate?: Date;
  notes?: string;
}

export interface LoanCalculationRequest {
  netIncome: number;
}

export interface LoanCalculationResponse {
  suggestedAmount: number;
  maxAllowedAmount: number;
}

export interface CreateLoanRequest {
  customerId: number;
  loanAmount: number;
  netIncome: number;
  notes?: string;
}

export interface CustomerLoanHistory {
  customer: Customer;
  loans: Loan[];
  employments: Employment[];
}

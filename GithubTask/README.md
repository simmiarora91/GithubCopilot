# Loan Origination Workflow - POC

A comprehensive Proof of Concept (POC) for a Loan Origination Workflow system built with .NET Web API and Angular.

## Overview

This POC provides a foundational framework for loan origination, ensuring efficiency, accuracy, and scalability. The solution streamlines customer management, enhances user experience, and facilitates loan processing in a secure and structured manner.

## Features

### 1. **User Authentication**
- Secure 4-digit PIN-based authentication for employees
- Personalized welcome message upon successful login
- Session management with localStorage

### 2. **Customer Search and Management**
- Search customers by first name, last name, and date of birth
- Add new customers with comprehensive validation
- Customer details include: name, address, phone, email, and DOB
- Real-time form validation

### 3. **Employment Details Collection**
- Capture employment information: company name, net income, and last salary date
- Automatic management of active/inactive employment records
- Database storage for loan assessment

### 4. **Loan Amount Calculation and Application**
- Automatic loan calculation: Suggested = Net Income / 3
- Maximum allowed: Net Income / 2
- Employee can modify loan amount within limits
- Validation to prevent exceeding maximum allowed amount

### 5. **Loan History and Customer Activity Tracking**
- View complete customer loan history
- Display all previous transactions
- Track loan status (Pending, Approved, Rejected, Disbursed)
- View employment history

### 6. **API Integration and Data Management**
- RESTful API architecture
- Entity Framework Core with In-Memory Database (for POC)
- CORS enabled for Angular frontend
- Client-side caching for improved performance

## Architecture

### Backend (.NET 8 Web API)
```
LoanOriginationAPI/
├── Controllers/        # API endpoints
├── Services/           # Business logic layer
├── Models/             # Entity models
├── DTOs/               # Data Transfer Objects
├── Data/               # DbContext and database configuration
└── Program.cs          # Application entry point
```

### Frontend (Angular 17)
```
LoanOriginationUI/
├── src/
│   ├── app/
│   │   ├── components/     # UI components
│   │   ├── services/       # HTTP services
│   │   ├── models/         # TypeScript interfaces
│   │   └── app.module.ts   # Main module
│   ├── assets/             # Static assets
│   └── styles.css          # Global styles
```

## Prerequisites

- .NET 8 SDK
- Node.js (v18 or later)
- Angular CLI (`npm install -g @angular/cli`)
- Visual Studio Code or Visual Studio 2022

## Getting Started

### Backend Setup

1. Navigate to the API directory:
   ```powershell
   cd LoanOriginationAPI
   ```

2. Restore NuGet packages:
   ```powershell
   dotnet restore
   ```

3. Run the API:
   ```powershell
   dotnet run
   ```

   The API will start at `http://localhost:5000` (or `https://localhost:5001`)

### Frontend Setup

1. Navigate to the UI directory:
   ```powershell
   cd LoanOriginationUI
   ```

2. Install npm packages:
   ```powershell
   npm install
   ```

3. Start the Angular development server:
   ```powershell
   ng serve
   ```

   The application will be available at `http://localhost:4200`

## Test Credentials

### Employee PINs
- **PIN: 1234** - John Smith
- **PIN: 5678** - Sarah Johnson

## API Endpoints

### Authentication
- `POST /api/auth/login` - Employee login with PIN

### Customers
- `POST /api/customers/search` - Search customers
- `GET /api/customers/{id}` - Get customer by ID
- `POST /api/customers` - Create new customer

### Employment
- `POST /api/employment` - Create employment record
- `GET /api/employment/customer/{customerId}` - Get active employment

### Loans
- `POST /api/loans/calculate` - Calculate loan amounts
- `POST /api/loans` - Submit loan application
- `GET /api/loans/customer/{customerId}/history` - Get customer loan history
- `GET /api/loans` - Get all loans

## UI Screens

### 1. Login Screen
- Clean, modern design with gradient background
- 4-digit PIN input with visual feedback
- Error handling and validation

### 2. Customer Search Screen
- Multi-field search (name and DOB)
- Display search results in card format
- Quick navigation to customer details
- Option to add new customers

### 3. Customer Form
- Comprehensive form with validation
- Required fields: name, DOB, address, phone, email
- Real-time validation feedback
- Save and continue workflow

### 4. Employment Form
- Capture company name, net income, and last salary date
- Currency formatting for income
- Date picker for salary date
- Automatic progression to loan application

### 5. Loan Application Screen
- Display calculated loan amounts
- Editable loan amount with validation
- Visual summary of calculations
- Optional notes field

### 6. Loan History Screen
- Customer information summary
- Employment history with active status
- Complete loan history with status badges
- Apply for new loan functionality

## Technical Highlights

### Backend
- **Entity Framework Core** with In-Memory Database
- **Dependency Injection** for services
- **DTOs** for clean API contracts
- **Swagger** for API documentation
- **CORS** configuration for Angular

### Frontend
- **Angular 17** with TypeScript
- **Reactive Forms** for validation
- **RxJS** for async operations
- **Client-side caching** for performance
- **Responsive design** with CSS Grid and Flexbox

## Security Considerations

- PIN-based authentication (POC - use JWT in production)
- Input validation on both client and server
- CORS configuration for specific origin
- Secure database operations with parameterized queries

## Future Enhancements

1. **Authentication**: Implement JWT tokens for production
2. **Database**: Migrate to SQL Server or PostgreSQL
3. **File Upload**: Add document management for loan applications
4. **Notifications**: Email/SMS notifications for loan status
5. **Reporting**: Analytics dashboard for loan metrics
6. **Approval Workflow**: Multi-level approval system
7. **Credit Check Integration**: External API integration
8. **Payment Tracking**: Loan disbursement and repayment tracking

## License

This is a POC project for demonstration purposes.

## Support

For questions or issues, please contact the development team.

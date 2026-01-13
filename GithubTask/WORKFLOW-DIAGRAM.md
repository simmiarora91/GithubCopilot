# Loan Origination System - Workflow Diagram

## Complete User Journey

```
┌─────────────────────────────────────────────────────────────────────┐
│                         START: Employee Login                        │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
                        ┌───────────────────────┐
                        │   Login Screen        │
                        │   - Enter 4-digit PIN │
                        │   - Validate PIN      │
                        └───────────────────────┘
                                    │
                                    ▼
                        ┌───────────────────────┐
                        │   Authentication      │
                        │   - Query database    │
                        │   - Verify PIN        │
                        └───────────────────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    │                               │
                    ▼ Success                       ▼ Failure
        ┌───────────────────────┐         ┌───────────────────┐
        │  Welcome Message      │         │  Error Message    │
        │  "Welcome, [Name]!"   │         │  Try Again        │
        └───────────────────────┘         └───────────────────┘
                    │                               │
                    ▼                               └──► Return to Login
        ┌───────────────────────┐
        │  Customer Search      │
        │  - Search by name/DOB │
        │  - View results       │
        └───────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
┌─────────────────┐    ┌─────────────────┐
│  Customer Found │    │  No Customer    │
│  - View Details │    │  - Add New      │
└─────────────────┘    └─────────────────┘
        │                       │
        │                       ▼
        │              ┌─────────────────┐
        │              │  Customer Form  │
        │              │  - Fill details │
        │              │  - Validate     │
        │              │  - Save         │
        │              └─────────────────┘
        │                       │
        └───────────┬───────────┘
                    ▼
        ┌───────────────────────┐
        │  Check Employment     │
        └───────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
┌─────────────────┐    ┌─────────────────┐
│  Has Employment │    │  No Employment  │
└─────────────────┘    └─────────────────┘
        │                       │
        │                       ▼
        │              ┌─────────────────┐
        │              │ Employment Form │
        │              │ - Company name  │
        │              │ - Net income    │
        │              │ - Salary date   │
        │              │ - Save          │
        │              └─────────────────┘
        │                       │
        └───────────┬───────────┘
                    ▼
        ┌───────────────────────┐
        │  Loan Application     │
        │  - Calculate amounts  │
        │  - Suggested: /3      │
        │  - Maximum: /2        │
        └───────────────────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │  Employee Review      │
        │  - See calculations   │
        │  - Modify amount      │
        │  - Add notes          │
        └───────────────────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │  Validation           │
        │  - Amount ≤ Max?      │
        │  - Amount > 0?        │
        └───────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼ Valid                 ▼ Invalid
┌─────────────────┐    ┌─────────────────┐
│  Submit Loan    │    │  Show Error     │
│  - Save to DB   │    │  - Adjust       │
│  - Set Status   │    └─────────────────┘
└─────────────────┘             │
        │                       └──► Return to Review
        ▼
┌─────────────────┐
│  Loan History   │
│  - View loans   │
│  - View status  │
│  - Apply new    │
└─────────────────┘
        │
        ▼
┌─────────────────┐
│  END or Loop    │
│  - New loan     │
│  - Search       │
│  - Logout       │
└─────────────────┘
```

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Angular)                       │
└─────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
                    ▼             ▼             ▼
            ┌──────────┐  ┌──────────┐  ┌──────────┐
            │   Auth   │  │ Customer │  │   Loan   │
            │ Service  │  │ Service  │  │ Service  │
            └──────────┘  └──────────┘  └──────────┘
                    │             │             │
                    └─────────────┼─────────────┘
                                  │ HTTP Requests
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                       API Layer (Controllers)                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │   Auth   │  │ Customer │  │Employment│  │   Loan   │       │
│  │Controller│  │Controller│  │Controller│  │Controller│       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
└─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Business Logic (Services)                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │   Auth   │  │ Customer │  │Employment│  │   Loan   │       │
│  │ Service  │  │ Service  │  │ Service  │  │ Service  │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
└─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Data Access (DbContext)                       │
│                     LoanOriginationDbContext                     │
└─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Database (In-Memory)                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │Employee  │  │Customer  │  │Employment│  │   Loan   │       │
│  │  Table   │  │  Table   │  │  Table   │  │  Table   │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

---

## Entity Relationship Diagram

```
┌─────────────────────┐
│     Employee        │
├─────────────────────┤
│ Id (PK)             │
│ FirstName           │
│ LastName            │
│ PIN                 │
│ Email               │
│ CreatedDate         │
└─────────────────────┘


┌─────────────────────┐
│     Customer        │
├─────────────────────┤
│ Id (PK)             │
│ FirstName           │
│ LastName            │
│ DateOfBirth         │
│ Address             │
│ PhoneNumber         │
│ Email               │
│ CreatedDate         │
│ LastModifiedDate    │
└─────────────────────┘
          │
          │ 1
          │
          │ *
┌─────────┴───────────┐           ┌─────────────────────┐
│                     │           │                     │
▼                     ▼           ▼                     ▼
┌─────────────────────┐           ┌─────────────────────┐
│    Employment       │           │        Loan         │
├─────────────────────┤           ├─────────────────────┤
│ Id (PK)             │           │ Id (PK)             │
│ CustomerId (FK)     │           │ CustomerId (FK)     │
│ CompanyName         │           │ LoanAmount          │
│ NetIncome           │           │ SuggestedAmount     │
│ LastSalaryDate      │           │ MaxAllowedAmount    │
│ CreatedDate         │           │ NetIncome           │
│ IsActive            │           │ Status              │
└─────────────────────┘           │ ApplicationDate     │
                                  │ ApprovalDate        │
                                  │ Notes               │
                                  └─────────────────────┘
```

---

## State Diagram

```
┌────────────┐
│   Logged   │
│    Out     │
└────────────┘
      │
      │ Enter PIN
      ▼
┌────────────┐
│  Logging   │
│     In     │
└────────────┘
      │
      │ Success
      ▼
┌────────────┐       Search        ┌────────────┐
│  Logged In │◄────────────────────│ Searching  │
│  Dashboard │                     │ Customers  │
└────────────┘                     └────────────┘
      │
      │ Select/Add Customer
      ▼
┌────────────┐
│  Customer  │
│  Selected  │
└────────────┘
      │
      │ Has/Add Employment
      ▼
┌────────────┐
│Employment  │
│  Entered   │
└────────────┘
      │
      │ Calculate Loan
      ▼
┌────────────┐
│   Loan     │
│ Calculated │
└────────────┘
      │
      │ Submit
      ▼
┌────────────┐
│   Loan     │
│  Pending   │
└────────────┘
      │
      │ View History
      ▼
┌────────────┐
│   Loan     │
│  History   │
└────────────┘
      │
      │ Apply New or Logout
      └─────► Back to Dashboard or Logged Out
```

---

## API Request Flow

### Example: Submit Loan Application

```
1. User Action (Frontend)
   └─► Click "Submit Loan Application"
           │
           ▼
2. Angular Component
   └─► loanApplication.component.ts
       └─► onSubmit() method
           │
           ▼
3. Angular Service
   └─► loan.service.ts
       └─► createLoan(request)
           │
           ▼
4. HTTP Request
   └─► POST http://localhost:5000/api/loans
       └─► Body: { customerId, loanAmount, netIncome, notes }
           │
           ▼
5. API Controller
   └─► LoansController.cs
       └─► CreateLoan(CreateLoanRequest)
           │
           ▼
6. Business Service
   └─► LoanService.cs
       └─► CreateLoanAsync(request)
           ├─► Calculate loan amounts
           ├─► Validate loan amount
           └─► Create loan entity
           │
           ▼
7. Database Context
   └─► LoanOriginationDbContext
       └─► Loans.Add(loan)
       └─► SaveChangesAsync()
           │
           ▼
8. Database
   └─► In-Memory Database
       └─► Insert loan record
           │
           ▼
9. Response Path
   └─► Return LoanDto
       └─► Controller returns 201 Created
           └─► Service receives response
               └─► Component handles success
                   └─► Navigate to Loan History
```

---

## Security Flow

```
┌─────────────────┐
│  User enters    │
│  PIN: 1234      │
└─────────────────┘
        │
        ▼
┌─────────────────┐
│  Angular sends  │
│  POST /login    │
└─────────────────┘
        │
        ▼
┌─────────────────┐
│  API validates  │
│  PIN length     │
└─────────────────┘
        │
        ▼
┌─────────────────┐
│  Query database │
│  for employee   │
└─────────────────┘
        │
        ▼
┌─────────────────┐
│  Compare PIN    │
│  (string match) │
└─────────────────┘
        │
   ┌────┴────┐
   │         │
   ▼ Match   ▼ No Match
┌─────────┐ ┌─────────┐
│ Success │ │  Error  │
│ Return  │ │ Return  │
│Employee │ │ 401     │
└─────────┘ └─────────┘
   │
   ▼
┌─────────────────┐
│ Store employee  │
│ in localStorage │
└─────────────────┘
   │
   ▼
┌─────────────────┐
│ Navigate to     │
│ Dashboard       │
└─────────────────┘
```

---

## Component Navigation Flow

```
LoginComponent
    │
    │ Successful login
    ▼
CustomerSearchComponent
    │
    ├─► CustomerFormComponent
    │       │
    │       │ Customer created
    │       ▼
    │   EmploymentFormComponent
    │       │
    │       │ Employment saved
    │       ▼
    │   LoanApplicationComponent
    │       │
    │       │ Loan submitted
    │       ▼
    └─► LoanHistoryComponent
            │
            ├─► Apply new loan ──► LoanApplicationComponent
            │
            └─► Back to search ──► CustomerSearchComponent
```

---

## Calculation Logic Flow

```
Net Income Input: $6,000
        │
        ▼
┌────────────────────────┐
│  Calculate Suggested   │
│  $6,000 ÷ 3 = $2,000   │
└────────────────────────┘
        │
        ▼
┌────────────────────────┐
│  Calculate Maximum     │
│  $6,000 ÷ 2 = $3,000   │
└────────────────────────┘
        │
        ▼
┌────────────────────────┐
│  Display to Employee   │
│  Suggested: $2,000     │
│  Maximum: $3,000       │
└────────────────────────┘
        │
        ▼
┌────────────────────────┐
│  Employee Modifies     │
│  New Amount: $2,500    │
└────────────────────────┘
        │
        ▼
┌────────────────────────┐
│  Validate              │
│  $2,500 ≤ $3,000? ✓    │
└────────────────────────┘
        │
        ▼
┌────────────────────────┐
│  Submit Application    │
│  Amount: $2,500        │
└────────────────────────┘
```

This workflow provides a complete visual representation of the entire Loan Origination System!

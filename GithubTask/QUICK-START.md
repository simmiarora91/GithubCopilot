# Quick Start Guide - Loan Origination POC

## Prerequisites Check

Before starting, ensure you have:
- [ ] .NET 8 SDK installed
- [ ] Node.js (v18+) installed
- [ ] Angular CLI installed globally

## Installation Steps

### Step 1: Backend (API) Setup

```powershell
# Navigate to API directory
cd c:\Users\simmi\Documents\Task2\CopilotRefactorLab\LoanOriginationAPI

# Restore packages
dotnet restore

# Run the API
dotnet run --urls "http://localhost:5000"
```

**Expected Output**: 
```
Now listening on: http://localhost:5000
Application started. Press Ctrl+C to shut down.
```

**Swagger UI**: Open http://localhost:5000/swagger in your browser

---

### Step 2: Frontend (Angular) Setup

Open a **new terminal window**:

```powershell
# Navigate to UI directory
cd c:\Users\simmi\Documents\Task2\CopilotRefactorLab\LoanOriginationUI

# Install dependencies
npm install

# Start Angular dev server
ng serve --open
```

**Expected Output**:
```
Application bundle generation complete.
** Angular Live Development Server is listening on localhost:4200 **
```

The application will automatically open in your browser at http://localhost:4200

---

## Testing the Application

### 1. Login
- **URL**: http://localhost:4200/login
- **Test PINs**:
  - `1234` - John Smith
  - `5678` - Sarah Johnson

### 2. Create a New Customer
1. Click "Add New Customer"
2. Fill in the form:
   - First Name: Jane
   - Last Name: Doe
   - DOB: 01/15/1990
   - Address: 123 Main St, City, State 12345
   - Phone: (555) 123-4567
   - Email: jane.doe@example.com
3. Click "Save & Continue"

### 3. Add Employment Details
1. Company Name: Tech Corp
2. Net Income: 6000
3. Last Salary Date: (current date)
4. Click "Continue to Loan Application"

### 4. Apply for Loan
- **Suggested Amount**: $2000 (6000 / 3)
- **Max Allowed**: $3000 (6000 / 2)
- Modify loan amount if desired (must be ≤ $3000)
- Add notes (optional)
- Click "Submit Loan Application"

### 5. View Loan History
- Review the submitted loan
- See employment history
- Status will be "Pending"

---

## Common Issues & Solutions

### Issue: API CORS Error
**Symptom**: "Access to XMLHttpRequest has been blocked by CORS policy"

**Solution**: 
- Ensure API is running on http://localhost:5000
- Check CORS configuration in Program.cs allows http://localhost:4200

### Issue: npm install fails
**Symptom**: "npm ERR! code ERESOLVE"

**Solution**:
```powershell
npm install --legacy-peer-deps
```

### Issue: Port 5000 or 4200 already in use
**Solution**:
```powershell
# For API (use different port)
dotnet run --urls "http://localhost:5001"

# Update API URL in Angular services to http://localhost:5001

# For Angular (use different port)
ng serve --port 4201
```

### Issue: Database not seeding
**Symptom**: Login fails with all test PINs

**Solution**:
- Stop the API
- Delete any existing database files
- Restart the API (In-Memory DB will auto-seed)

---

## Project Structure

```
CopilotRefactorLab/
├── LoanOriginationAPI/          # .NET 8 Web API
│   ├── Controllers/              # API endpoints
│   ├── Services/                 # Business logic
│   ├── Models/                   # Entity models
│   ├── DTOs/                     # Data transfer objects
│   ├── Data/                     # Database context
│   └── Program.cs                # Entry point
│
├── LoanOriginationUI/           # Angular 17 Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/      # UI components
│   │   │   ├── services/        # HTTP services
│   │   │   └── models/          # TypeScript interfaces
│   │   └── styles.css           # Global styles
│   ├── package.json
│   └── angular.json
│
├── README.md                     # Full documentation
└── UI-DESIGN-MOCKUPS.md         # UI design specifications
```

---

## API Endpoints Reference

### Authentication
- `POST /api/auth/login` - Login with PIN

### Customers
- `POST /api/customers/search` - Search customers
- `POST /api/customers` - Create customer
- `GET /api/customers/{id}` - Get customer

### Employment
- `POST /api/employment` - Create employment
- `GET /api/employment/customer/{id}` - Get active employment

### Loans
- `POST /api/loans/calculate` - Calculate loan amounts
- `POST /api/loans` - Submit loan application
- `GET /api/loans/customer/{id}/history` - Get history

---

## Development Commands

### Backend
```powershell
# Build
dotnet build

# Run with hot reload
dotnet watch run

# Clean
dotnet clean
```

### Frontend
```powershell
# Development server
ng serve

# Build for production
ng build --configuration production

# Run tests
ng test

# Generate component
ng generate component component-name
```

---

## Next Steps

After testing the POC, consider:

1. **Database**: Migrate from In-Memory to SQL Server
2. **Authentication**: Implement JWT tokens
3. **Validation**: Add more business rules
4. **Testing**: Add unit and integration tests
5. **Deployment**: Deploy to Azure or AWS
6. **Monitoring**: Add logging and analytics
7. **Documentation**: API documentation with Swagger

---

## Support

For issues or questions:
1. Check the README.md for detailed documentation
2. Review UI-DESIGN-MOCKUPS.md for design specifications
3. Check API swagger documentation at /swagger
4. Review console logs in browser (F12) and terminal

---

## Clean Up

To stop the application:
1. Press `Ctrl+C` in the API terminal
2. Press `Ctrl+C` in the Angular terminal
3. Close browser tabs

To start fresh:
- API: Restart will create new In-Memory database
- UI: Clear localStorage in browser DevTools

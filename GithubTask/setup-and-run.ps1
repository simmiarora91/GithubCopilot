# Loan Origination System - Setup and Run Script
# This script will help you set up and run both the backend and frontend

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Loan Origination System - Setup & Run" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor Yellow

# Check .NET
$dotnetVersion = dotnet --version 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ .NET SDK found: $dotnetVersion" -ForegroundColor Green
} else {
    Write-Host "✗ .NET SDK not found. Please install .NET 8 SDK" -ForegroundColor Red
    exit 1
}

# Check Node.js
$nodeVersion = node --version 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "✗ Node.js not found. Please install Node.js v18+" -ForegroundColor Red
    exit 1
}

# Check Angular CLI
$ngVersion = ng version 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Angular CLI found" -ForegroundColor Green
} else {
    Write-Host "✗ Angular CLI not found. Installing..." -ForegroundColor Yellow
    npm install -g @angular/cli
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Options" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "1. Setup Backend API" -ForegroundColor White
Write-Host "2. Setup Frontend UI" -ForegroundColor White
Write-Host "3. Run Backend API" -ForegroundColor White
Write-Host "4. Run Frontend UI" -ForegroundColor White
Write-Host "5. Setup & Run Everything" -ForegroundColor Green
Write-Host "6. Exit" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Select an option (1-6)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "Setting up Backend API..." -ForegroundColor Yellow
        cd LoanOriginationAPI
        dotnet restore
        dotnet build
        Write-Host "✓ Backend setup complete!" -ForegroundColor Green
        cd ..
    }
    "2" {
        Write-Host ""
        Write-Host "Setting up Frontend UI..." -ForegroundColor Yellow
        cd LoanOriginationUI
        npm install
        Write-Host "✓ Frontend setup complete!" -ForegroundColor Green
        cd ..
    }
    "3" {
        Write-Host ""
        Write-Host "Starting Backend API on http://localhost:5000..." -ForegroundColor Yellow
        Write-Host "Press Ctrl+C to stop" -ForegroundColor Cyan
        Write-Host ""
        cd LoanOriginationAPI
        dotnet run --urls "http://localhost:5000"
    }
    "4" {
        Write-Host ""
        Write-Host "Starting Frontend UI on http://localhost:4200..." -ForegroundColor Yellow
        Write-Host "Press Ctrl+C to stop" -ForegroundColor Cyan
        Write-Host ""
        cd LoanOriginationUI
        ng serve --open
    }
    "5" {
        Write-Host ""
        Write-Host "Setting up Backend..." -ForegroundColor Yellow
        cd LoanOriginationAPI
        dotnet restore
        dotnet build
        cd ..
        
        Write-Host "Setting up Frontend..." -ForegroundColor Yellow
        cd LoanOriginationUI
        npm install
        cd ..
        
        Write-Host ""
        Write-Host "✓ Setup complete!" -ForegroundColor Green
        Write-Host ""
        Write-Host "To run the application:" -ForegroundColor Cyan
        Write-Host "1. Open a terminal and run: cd LoanOriginationAPI; dotnet run --urls http://localhost:5000" -ForegroundColor White
        Write-Host "2. Open another terminal and run: cd LoanOriginationUI; ng serve --open" -ForegroundColor White
        Write-Host ""
        Write-Host "Or run this script again and select option 3 and 4 in separate terminals" -ForegroundColor Cyan
    }
    "6" {
        Write-Host "Goodbye!" -ForegroundColor Cyan
        exit 0
    }
    default {
        Write-Host "Invalid option. Please run the script again." -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Useful Information" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Backend API: http://localhost:5000" -ForegroundColor White
Write-Host "Swagger UI: http://localhost:5000/swagger" -ForegroundColor White
Write-Host "Frontend UI: http://localhost:4200" -ForegroundColor White
Write-Host ""
Write-Host "Test PINs:" -ForegroundColor White
Write-Host "  1234 - John Smith" -ForegroundColor White
Write-Host "  5678 - Sarah Johnson" -ForegroundColor White
Write-Host ""
Write-Host "Documentation:" -ForegroundColor White
Write-Host "  README.md - Full documentation" -ForegroundColor White
Write-Host "  QUICK-START.md - Setup guide" -ForegroundColor White
Write-Host "  UI-DESIGN-MOCKUPS.md - UI specifications" -ForegroundColor White
Write-Host "  PROJECT-SUMMARY.md - Project overview" -ForegroundColor White
Write-Host ""

using Microsoft.EntityFrameworkCore;
using LoanOriginationAPI.Data;
using LoanOriginationAPI.Models;
using LoanOriginationAPI.DTOs;

namespace LoanOriginationAPI.Services
{
    public interface ILoanService
    {
        Task<LoanCalculationResponse> CalculateLoanAmountAsync(LoanCalculationRequest request);
        Task<LoanDto> CreateLoanAsync(CreateLoanRequest request);
        Task<CustomerLoanHistoryDto?> GetCustomerLoanHistoryAsync(int customerId);
        Task<List<LoanDto>> GetAllLoansAsync();
    }

    public class LoanService : ILoanService
    {
        private readonly LoanOriginationDbContext _context;

        public LoanService(LoanOriginationDbContext context)
        {
            _context = context;
        }

        public Task<LoanCalculationResponse> CalculateLoanAmountAsync(LoanCalculationRequest request)
        {
            var suggestedAmount = Math.Round(request.NetIncome / 3, 0);
            var maxAllowedAmount = Math.Round(request.NetIncome / 2, 0);

            return Task.FromResult(new LoanCalculationResponse
            {
                SuggestedAmount = suggestedAmount,
                MaxAllowedAmount = maxAllowedAmount
            });
        }

        public async Task<LoanDto> CreateLoanAsync(CreateLoanRequest request)
        {
            var calculation = await CalculateLoanAmountAsync(new LoanCalculationRequest
            {
                NetIncome = request.NetIncome
            });

            // Validate loan amount
            if (request.LoanAmount > calculation.MaxAllowedAmount)
            {
                throw new InvalidOperationException($"Loan amount cannot exceed {calculation.MaxAllowedAmount:C}");
            }

            var loan = new Loan
            {
                CustomerId = request.CustomerId,
                LoanAmount = request.LoanAmount,
                SuggestedAmount = calculation.SuggestedAmount,
                MaxAllowedAmount = calculation.MaxAllowedAmount,
                NetIncome = request.NetIncome,
                Status = "Pending",
                ApplicationDate = DateTime.UtcNow,
                Notes = request.Notes
            };

            _context.Loans.Add(loan);
            await _context.SaveChangesAsync();

            return new LoanDto
            {
                Id = loan.Id,
                CustomerId = loan.CustomerId,
                LoanAmount = loan.LoanAmount,
                SuggestedAmount = loan.SuggestedAmount,
                MaxAllowedAmount = loan.MaxAllowedAmount,
                NetIncome = loan.NetIncome,
                Status = loan.Status,
                ApplicationDate = loan.ApplicationDate,
                ApprovalDate = loan.ApprovalDate,
                Notes = loan.Notes
            };
        }

        public async Task<CustomerLoanHistoryDto?> GetCustomerLoanHistoryAsync(int customerId)
        {
            var customer = await _context.Customers
                .Include(c => c.Loans)
                .Include(c => c.Employments)
                .FirstOrDefaultAsync(c => c.Id == customerId);

            if (customer == null)
                return null;

            return new CustomerLoanHistoryDto
            {
                Customer = new CustomerDto
                {
                    Id = customer.Id,
                    FirstName = customer.FirstName,
                    LastName = customer.LastName,
                    DateOfBirth = customer.DateOfBirth,
                    Address = customer.Address,
                    PhoneNumber = customer.PhoneNumber,
                    Email = customer.Email,
                    CreatedDate = customer.CreatedDate
                },
                Loans = customer.Loans.Select(l => new LoanDto
                {
                    Id = l.Id,
                    CustomerId = l.CustomerId,
                    LoanAmount = l.LoanAmount,
                    SuggestedAmount = l.SuggestedAmount,
                    MaxAllowedAmount = l.MaxAllowedAmount,
                    NetIncome = l.NetIncome,
                    Status = l.Status,
                    ApplicationDate = l.ApplicationDate,
                    ApprovalDate = l.ApprovalDate,
                    Notes = l.Notes
                }).OrderByDescending(l => l.ApplicationDate).ToList(),
                Employments = customer.Employments.Select(e => new EmploymentDto
                {
                    Id = e.Id,
                    CustomerId = e.CustomerId,
                    CompanyName = e.CompanyName,
                    NetIncome = e.NetIncome,
                    LastSalaryDate = e.LastSalaryDate,
                    IsActive = e.IsActive
                }).ToList()
            };
        }

        public async Task<List<LoanDto>> GetAllLoansAsync()
        {
            var loans = await _context.Loans
                .OrderByDescending(l => l.ApplicationDate)
                .ToListAsync();

            return loans.Select(l => new LoanDto
            {
                Id = l.Id,
                CustomerId = l.CustomerId,
                LoanAmount = l.LoanAmount,
                SuggestedAmount = l.SuggestedAmount,
                MaxAllowedAmount = l.MaxAllowedAmount,
                NetIncome = l.NetIncome,
                Status = l.Status,
                ApplicationDate = l.ApplicationDate,
                ApprovalDate = l.ApprovalDate,
                Notes = l.Notes
            }).ToList();
        }
    }
}

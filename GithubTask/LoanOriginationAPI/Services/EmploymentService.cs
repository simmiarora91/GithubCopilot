using Microsoft.EntityFrameworkCore;
using LoanOriginationAPI.Data;
using LoanOriginationAPI.Models;
using LoanOriginationAPI.DTOs;

namespace LoanOriginationAPI.Services
{
    public interface IEmploymentService
    {
        Task<EmploymentDto> CreateEmploymentAsync(CreateEmploymentRequest request);
        Task<EmploymentDto?> GetActiveEmploymentByCustomerIdAsync(int customerId);
    }

    public class EmploymentService : IEmploymentService
    {
        private readonly LoanOriginationDbContext _context;

        public EmploymentService(LoanOriginationDbContext context)
        {
            _context = context;
        }

        public async Task<EmploymentDto> CreateEmploymentAsync(CreateEmploymentRequest request)
        {
            // Deactivate any existing active employment for this customer
            var existingEmployments = await _context.Employments
                .Where(e => e.CustomerId == request.CustomerId && e.IsActive)
                .ToListAsync();

            foreach (var emp in existingEmployments)
            {
                emp.IsActive = false;
            }

            var employment = new Employment
            {
                CustomerId = request.CustomerId,
                CompanyName = request.CompanyName,
                NetIncome = request.NetIncome,
                LastSalaryDate = request.LastSalaryDate,
                CreatedDate = DateTime.UtcNow,
                IsActive = true
            };

            _context.Employments.Add(employment);
            await _context.SaveChangesAsync();

            return new EmploymentDto
            {
                Id = employment.Id,
                CustomerId = employment.CustomerId,
                CompanyName = employment.CompanyName,
                NetIncome = employment.NetIncome,
                LastSalaryDate = employment.LastSalaryDate,
                IsActive = employment.IsActive
            };
        }

        public async Task<EmploymentDto?> GetActiveEmploymentByCustomerIdAsync(int customerId)
        {
            var employment = await _context.Employments
                .FirstOrDefaultAsync(e => e.CustomerId == customerId && e.IsActive);

            if (employment == null)
                return null;

            return new EmploymentDto
            {
                Id = employment.Id,
                CustomerId = employment.CustomerId,
                CompanyName = employment.CompanyName,
                NetIncome = employment.NetIncome,
                LastSalaryDate = employment.LastSalaryDate,
                IsActive = employment.IsActive
            };
        }
    }
}

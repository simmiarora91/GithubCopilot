using Microsoft.EntityFrameworkCore;
using LoanOriginationAPI.Data;
using LoanOriginationAPI.Models;
using LoanOriginationAPI.DTOs;

namespace LoanOriginationAPI.Services
{
    public interface IAuthService
    {
        Task<LoginResponse> AuthenticateAsync(LoginRequest request);
    }

    public class AuthService : IAuthService
    {
        private readonly LoanOriginationDbContext _context;

        public AuthService(LoanOriginationDbContext context)
        {
            _context = context;
        }

        public async Task<LoginResponse> AuthenticateAsync(LoginRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.PIN) || request.PIN.Length != 4)
            {
                return new LoginResponse
                {
                    Success = false,
                    Message = "Invalid PIN format. PIN must be 4 digits."
                };
            }

            var employee = await _context.Employees
                .FirstOrDefaultAsync(e => e.PIN == request.PIN);

            if (employee == null)
            {
                return new LoginResponse
                {
                    Success = false,
                    Message = "Invalid PIN. Please try again."
                };
            }

            return new LoginResponse
            {
                Success = true,
                Message = $"Welcome, {employee.FirstName} {employee.LastName}!",
                Employee = new EmployeeDto
                {
                    Id = employee.Id,
                    FirstName = employee.FirstName,
                    LastName = employee.LastName,
                    Email = employee.Email
                }
            };
        }
    }
}

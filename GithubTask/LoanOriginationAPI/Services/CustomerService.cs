using Microsoft.EntityFrameworkCore;
using LoanOriginationAPI.Data;
using LoanOriginationAPI.Models;
using LoanOriginationAPI.DTOs;

namespace LoanOriginationAPI.Services
{
    public interface ICustomerService
    {
        Task<List<CustomerDto>> SearchCustomersAsync(CustomerSearchRequest request);
        Task<CustomerDto?> GetCustomerByIdAsync(int id);
        Task<CustomerDto> CreateCustomerAsync(CreateCustomerRequest request);
    }

    public class CustomerService : ICustomerService
    {
        private readonly LoanOriginationDbContext _context;

        public CustomerService(LoanOriginationDbContext context)
        {
            _context = context;
        }

        public async Task<List<CustomerDto>> SearchCustomersAsync(CustomerSearchRequest request)
        {
            var query = _context.Customers.AsQueryable();

            if (!string.IsNullOrWhiteSpace(request.FirstName))
            {
                query = query.Where(c => c.FirstName.ToLower().Contains(request.FirstName.ToLower()));
            }

            if (!string.IsNullOrWhiteSpace(request.LastName))
            {
                query = query.Where(c => c.LastName.ToLower().Contains(request.LastName.ToLower()));
            }

            if (request.DateOfBirth.HasValue)
            {
                query = query.Where(c => c.DateOfBirth.Date == request.DateOfBirth.Value.Date);
            }

            var customers = await query.ToListAsync();

            return customers.Select(c => new CustomerDto
            {
                Id = c.Id,
                FirstName = c.FirstName,
                LastName = c.LastName,
                DateOfBirth = c.DateOfBirth,
                Address = c.Address,
                PhoneNumber = c.PhoneNumber,
                Email = c.Email,
                CreatedDate = c.CreatedDate
            }).ToList();
        }

        public async Task<CustomerDto?> GetCustomerByIdAsync(int id)
        {
            var customer = await _context.Customers.FindAsync(id);
            
            if (customer == null)
                return null;

            return new CustomerDto
            {
                Id = customer.Id,
                FirstName = customer.FirstName,
                LastName = customer.LastName,
                DateOfBirth = customer.DateOfBirth,
                Address = customer.Address,
                PhoneNumber = customer.PhoneNumber,
                Email = customer.Email,
                CreatedDate = customer.CreatedDate
            };
        }

        public async Task<CustomerDto> CreateCustomerAsync(CreateCustomerRequest request)
        {
            var customer = new Customer
            {
                FirstName = request.FirstName,
                LastName = request.LastName,
                DateOfBirth = request.DateOfBirth,
                Address = request.Address,
                PhoneNumber = request.PhoneNumber,
                Email = request.Email,
                CreatedDate = DateTime.UtcNow
            };

            _context.Customers.Add(customer);
            await _context.SaveChangesAsync();

            return new CustomerDto
            {
                Id = customer.Id,
                FirstName = customer.FirstName,
                LastName = customer.LastName,
                DateOfBirth = customer.DateOfBirth,
                Address = customer.Address,
                PhoneNumber = customer.PhoneNumber,
                Email = customer.Email,
                CreatedDate = customer.CreatedDate
            };
        }
    }
}

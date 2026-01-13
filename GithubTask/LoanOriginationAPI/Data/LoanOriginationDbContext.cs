using Microsoft.EntityFrameworkCore;
using LoanOriginationAPI.Models;

namespace LoanOriginationAPI.Data
{
    public class LoanOriginationDbContext : DbContext
    {
        public LoanOriginationDbContext(DbContextOptions<LoanOriginationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Employee> Employees { get; set; }
        public DbSet<Customer> Customers { get; set; }
        public DbSet<Employment> Employments { get; set; }
        public DbSet<Loan> Loans { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure relationships
            modelBuilder.Entity<Customer>()
                .HasMany(c => c.Employments)
                .WithOne(e => e.Customer)
                .HasForeignKey(e => e.CustomerId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Customer>()
                .HasMany(c => c.Loans)
                .WithOne(l => l.Customer)
                .HasForeignKey(l => l.CustomerId)
                .OnDelete(DeleteBehavior.Cascade);

            // Seed data for testing
            modelBuilder.Entity<Employee>().HasData(
                new Employee
                {
                    Id = 1,
                    FirstName = "John",
                    LastName = "Smith",
                    Email = "john.smith@loancompany.com",
                    PIN = "1234",
                    CreatedDate = DateTime.UtcNow
                },
                new Employee
                {
                    Id = 2,
                    FirstName = "Sarah",
                    LastName = "Johnson",
                    Email = "sarah.johnson@loancompany.com",
                    PIN = "5678",
                    CreatedDate = DateTime.UtcNow
                }
            );
        }
    }
}

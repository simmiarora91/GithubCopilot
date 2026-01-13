namespace LoanOriginationAPI.DTOs
{
    public class EmploymentDto
    {
        public int Id { get; set; }
        public int CustomerId { get; set; }
        public string CompanyName { get; set; } = string.Empty;
        public decimal NetIncome { get; set; }
        public DateTime LastSalaryDate { get; set; }
        public bool IsActive { get; set; }
    }

    public class CreateEmploymentRequest
    {
        public int CustomerId { get; set; }
        public string CompanyName { get; set; } = string.Empty;
        public decimal NetIncome { get; set; }
        public DateTime LastSalaryDate { get; set; }
    }
}

namespace LoanOriginationAPI.DTOs
{
    public class LoanDto
    {
        public int Id { get; set; }
        public int CustomerId { get; set; }
        public decimal LoanAmount { get; set; }
        public decimal SuggestedAmount { get; set; }
        public decimal MaxAllowedAmount { get; set; }
        public decimal NetIncome { get; set; }
        public string Status { get; set; } = string.Empty;
        public DateTime ApplicationDate { get; set; }
        public DateTime? ApprovalDate { get; set; }
        public string? Notes { get; set; }
    }

    public class LoanCalculationRequest
    {
        public decimal NetIncome { get; set; }
    }

    public class LoanCalculationResponse
    {
        public decimal SuggestedAmount { get; set; }
        public decimal MaxAllowedAmount { get; set; }
    }

    public class CreateLoanRequest
    {
        public int CustomerId { get; set; }
        public decimal LoanAmount { get; set; }
        public decimal NetIncome { get; set; }
        public string? Notes { get; set; }
    }

    public class CustomerLoanHistoryDto
    {
        public CustomerDto Customer { get; set; } = null!;
        public List<LoanDto> Loans { get; set; } = new List<LoanDto>();
        public List<EmploymentDto> Employments { get; set; } = new List<EmploymentDto>();
    }
}

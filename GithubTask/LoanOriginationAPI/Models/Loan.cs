using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace LoanOriginationAPI.Models
{
    public class Loan
    {
        [Key]
        public int Id { get; set; }
        
        [Required]
        public int CustomerId { get; set; }
        
        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal LoanAmount { get; set; }
        
        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal SuggestedAmount { get; set; }
        
        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal MaxAllowedAmount { get; set; }
        
        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal NetIncome { get; set; }
        
        [Required]
        [StringLength(50)]
        public string Status { get; set; } = "Pending"; // Pending, Approved, Rejected, Disbursed
        
        public DateTime ApplicationDate { get; set; } = DateTime.UtcNow;
        
        public DateTime? ApprovalDate { get; set; }
        
        public string? Notes { get; set; }
        
        // Navigation property
        [ForeignKey("CustomerId")]
        public Customer Customer { get; set; } = null!;
    }
}

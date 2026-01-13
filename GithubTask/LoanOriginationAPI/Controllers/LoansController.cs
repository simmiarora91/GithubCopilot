using Microsoft.AspNetCore.Mvc;
using LoanOriginationAPI.Services;
using LoanOriginationAPI.DTOs;

namespace LoanOriginationAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LoansController : ControllerBase
    {
        private readonly ILoanService _loanService;

        public LoansController(ILoanService loanService)
        {
            _loanService = loanService;
        }

        [HttpPost("calculate")]
        public async Task<ActionResult<LoanCalculationResponse>> CalculateLoanAmount([FromBody] LoanCalculationRequest request)
        {
            var calculation = await _loanService.CalculateLoanAmountAsync(request);
            return Ok(calculation);
        }

        [HttpPost]
        public async Task<ActionResult<LoanDto>> CreateLoan([FromBody] CreateLoanRequest request)
        {
            try
            {
                var loan = await _loanService.CreateLoanAsync(request);
                return CreatedAtAction(nameof(GetCustomerLoanHistory), new { customerId = loan.CustomerId }, loan);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("customer/{customerId}/history")]
        public async Task<ActionResult<CustomerLoanHistoryDto>> GetCustomerLoanHistory(int customerId)
        {
            var history = await _loanService.GetCustomerLoanHistoryAsync(customerId);
            
            if (history == null)
                return NotFound(new { message = "Customer not found" });

            return Ok(history);
        }

        [HttpGet]
        public async Task<ActionResult<List<LoanDto>>> GetAllLoans()
        {
            var loans = await _loanService.GetAllLoansAsync();
            return Ok(loans);
        }
    }
}

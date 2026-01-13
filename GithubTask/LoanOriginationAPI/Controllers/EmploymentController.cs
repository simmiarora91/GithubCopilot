using Microsoft.AspNetCore.Mvc;
using LoanOriginationAPI.Services;
using LoanOriginationAPI.DTOs;

namespace LoanOriginationAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EmploymentController : ControllerBase
    {
        private readonly IEmploymentService _employmentService;

        public EmploymentController(IEmploymentService employmentService)
        {
            _employmentService = employmentService;
        }

        [HttpPost]
        public async Task<ActionResult<EmploymentDto>> CreateEmployment([FromBody] CreateEmploymentRequest request)
        {
            try
            {
                var employment = await _employmentService.CreateEmploymentAsync(request);
                return CreatedAtAction(nameof(GetActiveEmployment), new { customerId = employment.CustomerId }, employment);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("customer/{customerId}")]
        public async Task<ActionResult<EmploymentDto>> GetActiveEmployment(int customerId)
        {
            var employment = await _employmentService.GetActiveEmploymentByCustomerIdAsync(customerId);
            
            if (employment == null)
                return NotFound(new { message = "No active employment found for this customer" });

            return Ok(employment);
        }
    }
}

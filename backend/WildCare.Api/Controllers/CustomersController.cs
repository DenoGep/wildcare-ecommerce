using Microsoft.AspNetCore.Mvc;
using WildCare.Api.Data;
using WildCare.Api.Models;

namespace WildCare.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CustomersController : ControllerBase
    {
        private readonly CustomerRepository _customerRepository;

        public CustomersController(CustomerRepository customerRepository)
        {
            _customerRepository = customerRepository;
        }

        // POST: api/customers/login
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            if (request == null ||
                string.IsNullOrWhiteSpace(request.FullName) ||
                string.IsNullOrWhiteSpace(request.Email) ||
                string.IsNullOrWhiteSpace(request.Phone))
            {
                return BadRequest("Full name, email, and phone are required.");
            }

            try
            {
                // Normalize phone number by removing whitespaces
                var normalizedPhone = request.Phone?.Replace(" ", "").Replace("\t", "").Replace("\n", "") ?? "";
                
                // Burada DB tarafında Customers tablosuna bakıyor:
                //  - Eğer email+phone ile kayıt varsa onu çekiyor
                //  - Yoksa yeni müşteri kaydı açıyor
                var customer = _customerRepository.LoginOrCreate(
                    request.FullName,
                    request.Email,
                    normalizedPhone
                );

                var response = new LoginResponse
                {
                    CustomerID = customer.CustomerID,
                    FullName = customer.FullName,
                    Email = customer.Email,
                    Phone = customer.Phone
                };

                return Ok(response);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Error during login: " + ex.Message);
            }
        }
    }
}
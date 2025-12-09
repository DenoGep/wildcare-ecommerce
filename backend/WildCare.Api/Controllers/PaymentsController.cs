using Microsoft.AspNetCore.Mvc;
using System;
using WildCare.Api.Data;
using WildCare.Api.Models;

namespace WildCare.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentsController : ControllerBase
    {
        private readonly PaymentRepository _paymentRepository;

        public PaymentsController(PaymentRepository paymentRepository)
        {
            _paymentRepository = paymentRepository;
        }

        // POST api/payments
        [HttpPost]
        public IActionResult CreatePayment([FromBody] PaymentRequest request)
        {
            if (request == null)
            {
                return BadRequest("Request body is required.");
            }

            if (!ModelState.IsValid)
            {
                return ValidationProblem(ModelState);
            }

            try
            {
                int paymentId = _paymentRepository.CreatePayment(request);
                return Ok(new { paymentId });
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Error while creating payment: " + ex.Message);
            }
        }
    }
}

using Microsoft.AspNetCore.Mvc;
using System;
using WildCare.Api.Data;
using WildCare.Api.Models;

namespace WildCare.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly OrderRepository _orderRepository;

        public OrdersController(OrderRepository orderRepository)
        {
            _orderRepository = orderRepository;
        }

        // POST: api/orders  -> checkout endpoint
        [HttpPost]
        public IActionResult CreateOrder([FromBody] CreateOrderRequest request)
        {
            if (request == null)
            {
                return BadRequest("Request body is required.");
            }

            if (request.Items == null || request.Items.Count == 0)
            {
                ModelState.AddModelError("Items", "Cart is empty. At least one item is required.");
            }

            if (!ModelState.IsValid)
            {
                return ValidationProblem(ModelState);
            }

            try
            {
                int orderId = _orderRepository.CreateOrder(request);
                return Ok(new { orderId });
            }
            catch (Exception ex)
            {
                // In a real project, log ex
                return StatusCode(500, "Error while creating order: " + ex.Message);
            }
        }

        // GET: api/orders/by-email?email=...
        // Customer tarafı order history için
        [HttpGet("by-email")]
        public IActionResult GetOrdersByEmail([FromQuery] string email)
        {
            if (string.IsNullOrWhiteSpace(email))
            {
                return BadRequest("Email is required.");
            }

            try
            {
                var orders = _orderRepository.GetOrdersByEmail(email);
                return Ok(orders);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Error while fetching orders: " + ex.Message);
            }
        }

        // GET: api/orders
        // Admin tarafı için tüm siparişler
        [HttpGet]
        public IActionResult GetAllOrders()
        {
            try
            {
                var orders = _orderRepository.GetAllOrders();
                return Ok(orders);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Error while fetching all orders: " + ex.Message);
            }
        }
    }
}

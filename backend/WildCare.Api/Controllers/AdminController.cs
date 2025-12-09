using Microsoft.AspNetCore.Mvc;
using System;
using System.Globalization;
using System.Text;
using WildCare.Api.Data;

namespace WildCare.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AdminController : ControllerBase
    {
        private readonly OrderRepository _orderRepository;

        public AdminController(OrderRepository orderRepository)
        {
            _orderRepository = orderRepository;
        }

        // GET api/admin/orders  -> admin tablosu için
        [HttpGet("orders")]
        public IActionResult GetAllOrders()
        {
            try
            {
                var orders = _orderRepository.GetAllOrders();
                return Ok(orders);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Error while fetching orders: " + ex.Message);
            }
        }

        // GET api/admin/sales-by-product  -> chart için data
        [HttpGet("sales-by-product")]
        public IActionResult GetSalesByProduct()
        {
            try
            {
                var sales = _orderRepository.GetSalesByProduct();
                return Ok(sales);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Error while fetching sales data: " + ex.Message);
            }
        }

        // GET api/admin/orders/csv  -> CSV export
        [HttpGet("orders/csv")]
        public IActionResult DownloadOrdersCsv()
        {
            try
            {
                var orders = _orderRepository.GetAllOrders();

                var sb = new StringBuilder();
                sb.AppendLine("OrderId,OrderDate,CustomerName,CustomerEmail,TotalAmount,ItemCount");

                foreach (var o in orders)
                {
                    var line = string.Join(",", new[]
                    {
                        o.OrderId.ToString(),
                        o.OrderDate.ToString("yyyy-MM-dd HH:mm:ss"),
                        EscapeCsv(o.CustomerName ?? ""),
                        EscapeCsv(o.CustomerEmail ?? ""),
                        o.TotalAmount.ToString("0.00", CultureInfo.InvariantCulture),
                        o.ItemCount.ToString()
                    });

                    sb.AppendLine(line);
                }

                var bytes = Encoding.UTF8.GetBytes(sb.ToString());
                return File(bytes, "text/csv", "orders.csv");
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Error while generating CSV: " + ex.Message);
            }
        }

        private static string EscapeCsv(string? value)
        {
            if (string.IsNullOrEmpty(value)) return "";
            if (value.Contains(",") || value.Contains("\""))
            {
                return "\"" + value.Replace("\"", "\"\"") + "\"";
            }
            return value;
        }
    }
}

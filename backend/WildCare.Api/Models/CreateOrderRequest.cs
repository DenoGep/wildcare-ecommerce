using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace WildCare.Api.Models
{
    public class CreateOrderRequest
    {
        [Required]
        [StringLength(100)]
        public string? CustomerName { get; set; }

        [Required]
        [EmailAddress]
        public string? CustomerEmail { get; set; }

        public List<OrderItemDto> Items { get; set; } = new();
    }
}

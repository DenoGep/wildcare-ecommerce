using System.ComponentModel.DataAnnotations;

namespace WildCare.Api.Models
{
    public class OrderItemDto
    {
        [Required]
        public int ProductId { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Quantity must be at least 1.")]
        public int Quantity { get; set; }
    }
}

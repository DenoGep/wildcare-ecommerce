using System.ComponentModel.DataAnnotations;

namespace WildCare.Api.Models
{
    public class PaymentRequest
    {
        [Required]
        public int OrderId { get; set; }

        [Required]
        [StringLength(50)]
        public string PaymentMethod { get; set; } = "CreditCard";

        [Required]
        [Range(0.01, double.MaxValue, ErrorMessage = "Amount must be greater than zero.")]
        public decimal Amount { get; set; }

        [StringLength(100)]
        public string? TransactionCode { get; set; }

        [StringLength(20)]
        public string? PaymentStatus { get; set; } = "Paid";
    }
}

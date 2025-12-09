namespace WildCare.Api.Models
{
    public class Product
    {
        public int ProductId { get; set; }
        public string? Name { get; set; }
        public string? Animal { get; set; }
        public string? Type { get; set; }      // "wild" veya "collab"
        public decimal Price { get; set; }
        public string? Description { get; set; }
        public string? DonationInfo { get; set; }
    }
}

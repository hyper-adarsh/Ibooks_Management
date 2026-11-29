namespace backend.models
{
    public class OrderDto
    {
        public int OrderId { get; set; }
        public string Email { get; set; }
        public string BookTitle { get; set; }
        public decimal Price { get; set; }
        public string Status { get; set; }
        public DateTime OrderDate { get; set; }
    }

    public class CreateOrderDto
    {
        public string Email { get; set; }
        public string BookTitle { get; set; }
        public decimal Price { get; set; }
        public int? BookId { get; set; }      // optional — if provided, stock will be decremented
        public int Quantity { get; set; } = 1; // optional — defaults to 1
    }

    public class UpdateStatusDto
    {
        public string Status { get; set; }
    }

    // New DTO for stock-aware purchase
    public class OrderBookDto
    {
        public int BookId { get; set; }
        public string UserEmail { get; set; }
        public int Quantity { get; set; }
    }
}

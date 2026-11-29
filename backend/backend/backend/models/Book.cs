namespace backend.models
{
    public class Book
    {
        public int book_id { get; set; }
        public string title { get; set; }
        public string author { get; set; }
        public string description { get; set; }
        public decimal price { get; set; }
        public string image { get; set; }
        public int stock_quantity { get; set; }
    }
}

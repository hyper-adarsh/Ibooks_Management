namespace backend.models
{
    public class FavoriteDto
    {
        public int FavoriteId { get; set; }
        public string Email { get; set; }
        public string BookTitle { get; set; }
        public string Description { get; set; }
        public decimal Price { get; set; }
        public string Image { get; set; }
    }
    public class AddFavoriteDto
    {
        public string Email { get; set; }
        public string BookTitle { get; set; }
        public string Description { get; set; }
        public decimal Price { get; set; }
        public string Image { get; set; }
    }

}

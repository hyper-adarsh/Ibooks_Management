using Microsoft.AspNetCore.Mvc;
using backend.database;
using backend.models;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BooksController : ControllerBase
    {
        user db = new user();

        // ADD BOOK (stock_quantity defaults to 50)
        [HttpPost]
        public async Task<IActionResult> AddBook(
            string title,
            string author,
            string description,
            decimal price,
            IFormFile image,
            int stock_quantity = 50)
        {
            byte[] imageBytes = null;

            if (image != null)
            {
                using (MemoryStream ms = new MemoryStream())
                {
                    await image.CopyToAsync(ms);
                    imageBytes = ms.ToArray();
                }
            }

            db.addBook(title, author, description, price, imageBytes, stock_quantity);

            return Ok(new { message = "Book added successfully" });
        }

        // GET ALL BOOKS
        [HttpGet]
        public IActionResult GetBooks()
        {
            var books = db.getBooks();
            return Ok(books);
        }

        // DELETE BOOK
        [HttpDelete("{id}")]
        public IActionResult DeleteBook(int id)
        {
            db.deleteBook(id);
            return Ok(new { message = "Book deleted successfully" });
        }

        // UPDATE BOOK (stock_quantity defaults to 50 if not provided)
        [HttpPut("{id}")]
        public IActionResult UpdateBook(
            int id,
            string title,
            string author,
            string description,
            decimal price,
            int stock_quantity = 50)
        {
            db.updateBook(id, title, author, description, price, stock_quantity);
            return Ok(new { message = "Book updated successfully" });
        }
    }
}
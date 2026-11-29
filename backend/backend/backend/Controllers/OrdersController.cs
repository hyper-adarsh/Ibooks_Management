using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using backend.models;
using backend.database;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly IConfiguration _configuration;
        private readonly user _db = new user();

        public OrdersController(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        private string GetConnectionString()
        {
            return "Data Source=ADARSH\\SQLEXPRESS;Initial Catalog=Acadamicpro;Integrated Security=True;TrustServerCertificate=True";
        }

      
        [HttpPost("orderBook")]
        public IActionResult OrderBook([FromBody] OrderBookDto model)
        {
            if (model == null || string.IsNullOrEmpty(model.UserEmail) || model.BookId <= 0 || model.Quantity <= 0)
                return BadRequest(new { message = "Invalid order data. Provide bookId, userEmail, and quantity." });

            try
            {
                using SqlConnection con = new SqlConnection(GetConnectionString());
                con.Open();

                string selectQuery = "SELECT title, price, ISNULL(stock_quantity, 50) AS stock_quantity FROM books WHERE book_id = @BookId";
                SqlCommand selectCmd = new SqlCommand(selectQuery, con);
                selectCmd.Parameters.AddWithValue("@BookId", model.BookId);

                string bookTitle = "";
                decimal unitPrice = 0;
                int currentStock = 0;

                using (SqlDataReader reader = selectCmd.ExecuteReader())
                {
                    if (!reader.Read())
                        return NotFound(new { message = "Book not found." });

                    bookTitle = reader["title"].ToString();
                    unitPrice = Convert.ToDecimal(reader["price"]);
                    currentStock = Convert.ToInt32(reader["stock_quantity"]);
                }

                if (currentStock < model.Quantity)
                    return BadRequest(new { message = $"Insufficient stock. Only {currentStock} left." });

                decimal totalPrice = unitPrice * model.Quantity;

                string updateStockQuery = "UPDATE books SET stock_quantity = ISNULL(stock_quantity, 50) - @Qty WHERE book_id = @BookId AND ISNULL(stock_quantity, 50) >= @Qty";
                SqlCommand updateCmd = new SqlCommand(updateStockQuery, con);
                updateCmd.Parameters.AddWithValue("@Qty", model.Quantity);
                updateCmd.Parameters.AddWithValue("@BookId", model.BookId);

                int rowsUpdated = updateCmd.ExecuteNonQuery();
                if (rowsUpdated == 0)
                    return BadRequest(new { message = "Stock update failed. Please try again." });

                string insertQuery = "INSERT INTO orders (email, book_title, price, status, order_date) VALUES (@Email, @BookTitle, @Price, 'Order Confirmed', GETDATE())";
                SqlCommand insertCmd = new SqlCommand(insertQuery, con);
                insertCmd.Parameters.AddWithValue("@Email", model.UserEmail);
                insertCmd.Parameters.AddWithValue("@BookTitle", model.Quantity > 1 ? $"{bookTitle} (x{model.Quantity})" : bookTitle);
                insertCmd.Parameters.AddWithValue("@Price", totalPrice);
                insertCmd.ExecuteNonQuery();

                con.Close();

                return Ok(new
                {
                    message = "Order placed successfully",
                    bookTitle,
                    quantity = model.Quantity,
                    totalPrice
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Order failed: " + ex.Message });
            }
        }

       [HttpPost]
        public IActionResult CreateOrder([FromBody] CreateOrderDto model)
        {
            if (string.IsNullOrEmpty(model.Email) || string.IsNullOrEmpty(model.BookTitle))
                return BadRequest(new { message = "Invalid order data" });

            try
            {
                using SqlConnection con = new SqlConnection(GetConnectionString());
                con.Open();

                if (model.BookId.HasValue && model.BookId.Value > 0)
                {
                    int qty = model.Quantity > 0 ? model.Quantity : 1;
                    string updateStockQuery = "UPDATE books SET stock_quantity = ISNULL(stock_quantity, 50) - @Qty WHERE book_id = @BookId AND ISNULL(stock_quantity, 50) >= @Qty";
                    SqlCommand updateCmd = new SqlCommand(updateStockQuery, con);
                    updateCmd.Parameters.AddWithValue("@Qty", qty);
                    updateCmd.Parameters.AddWithValue("@BookId", model.BookId.Value);
                    updateCmd.ExecuteNonQuery();                }

                
                string query = "INSERT INTO orders (email, book_title, price, status, order_date) VALUES (@Email, @BookTitle, @Price, 'Order Confirmed', GETDATE())";
                SqlCommand cmd = new SqlCommand(query, con);
                cmd.Parameters.AddWithValue("@Email", model.Email);
                cmd.Parameters.AddWithValue("@BookTitle", model.BookTitle);
                cmd.Parameters.AddWithValue("@Price", model.Price);
                cmd.ExecuteNonQuery();

                con.Close();
                return Ok(new { message = "Order placed successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Order failed: " + ex.Message });
            }
        }

       
        [HttpGet]
        public IActionResult GetAllOrders()
        {
            List<OrderDto> list = new List<OrderDto>();
            using SqlConnection con = new SqlConnection(GetConnectionString());
            string query = "SELECT order_id, email, book_title, price, status, order_date FROM orders ORDER BY order_date DESC";

            SqlCommand cmd = new SqlCommand(query, con);
            con.Open();
            SqlDataReader reader = cmd.ExecuteReader();

            while (reader.Read())
            {
                list.Add(new OrderDto
                {
                    OrderId = Convert.ToInt32(reader["order_id"]),
                    Email = reader["email"].ToString(),
                    BookTitle = reader["book_title"].ToString(),
                    Price = Convert.ToDecimal(reader["price"]),
                    Status = reader["status"].ToString(),
                    OrderDate = Convert.ToDateTime(reader["order_date"])
                });
            }
            con.Close();
            return Ok(list);
        }

        
        [HttpGet("user/{email}")]
        public IActionResult GetUserOrders(string email)
        {
            List<OrderDto> list = new List<OrderDto>();
            using SqlConnection con = new SqlConnection(GetConnectionString());
            string query = "SELECT order_id, email, book_title, price, status, order_date FROM orders WHERE email = @Email ORDER BY order_date DESC";

            SqlCommand cmd = new SqlCommand(query, con);
            cmd.Parameters.AddWithValue("@Email", email);

            con.Open();
            SqlDataReader reader = cmd.ExecuteReader();

            while (reader.Read())
            {
                list.Add(new OrderDto
                {
                    OrderId = Convert.ToInt32(reader["order_id"]),
                    Email = reader["email"].ToString(),
                    BookTitle = reader["book_title"].ToString(),
                    Price = Convert.ToDecimal(reader["price"]),
                    Status = reader["status"].ToString(),
                    OrderDate = Convert.ToDateTime(reader["order_date"])
                });
            }
            con.Close();
            return Ok(list);
        }

      
        [HttpPut("{id}/status")]
        public IActionResult UpdateOrderStatus(int id, [FromBody] UpdateStatusDto model)
        {
            using SqlConnection con = new SqlConnection(GetConnectionString());
            string query = "UPDATE orders SET status = @Status WHERE order_id = @Id";

            SqlCommand cmd = new SqlCommand(query, con);
            cmd.Parameters.AddWithValue("@Status", model.Status);
            cmd.Parameters.AddWithValue("@Id", id);

            con.Open();
            int rowsAffected = cmd.ExecuteNonQuery();
            con.Close();

            if (rowsAffected == 0)
                return NotFound(new { message = "Order not found" });

            return Ok(new { message = "Order status updated successfully" });
        }
    }
}

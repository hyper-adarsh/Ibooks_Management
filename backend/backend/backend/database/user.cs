using Microsoft.Data.SqlClient;
using backend.models;

namespace backend.database
{
    public class user
    {
        SqlConnection coon = new SqlConnection(
            "Data Source=ADARSH\\SQLEXPRESS;Initial Catalog=Acadamicpro;Integrated Security=True;TrustServerCertificate=True"
        );

        // Register User
        public void senddata(string username, string Email, string Password)
        {
            coon.Open();

            string query = "INSERT INTO rigester(username,Email,Password) VALUES(@username,@Email,@Password)";

            SqlCommand cmd = new SqlCommand(query, coon);

            cmd.Parameters.AddWithValue("@username", username);
            cmd.Parameters.AddWithValue("@Email", Email);
            cmd.Parameters.AddWithValue("@Password", Password);

            cmd.ExecuteNonQuery();
            coon.Close();
        }

        // ADD BOOK (now includes stock_quantity, defaults to 50)
        public void addBook(string title, string author, string description, decimal price, byte[] image, int stock_quantity = 50)
        {
            coon.Open();

            string query = "INSERT INTO books(title,author,description,price,image,stock_quantity) VALUES(@title,@author,@description,@price,@image,@stock_quantity)";

            SqlCommand cmd = new SqlCommand(query, coon);

            cmd.Parameters.AddWithValue("@title", title);
            cmd.Parameters.AddWithValue("@author", author);
            cmd.Parameters.AddWithValue("@description", description);
            cmd.Parameters.AddWithValue("@price", price);
            cmd.Parameters.AddWithValue("@image", (object)image ?? DBNull.Value);
            cmd.Parameters.AddWithValue("@stock_quantity", stock_quantity);

            cmd.ExecuteNonQuery();
            coon.Close();
        }

        // GET BOOKS (returns stock_quantity)
        public List<Book> getBooks()
        {
            List<Book> books = new List<Book>();

            coon.Open();

            string query = "SELECT book_id, title, author, description, price, image, stock_quantity FROM books";

            SqlCommand cmd = new SqlCommand(query, coon);

            SqlDataReader reader = cmd.ExecuteReader();

            while (reader.Read())
            {
                books.Add(new Book
                {
                    book_id = Convert.ToInt32(reader["book_id"]),
                    title = reader["title"].ToString(),
                    author = reader["author"].ToString(),
                    description = reader["description"].ToString(),
                    price = Convert.ToDecimal(reader["price"]),
                    stock_quantity = reader["stock_quantity"] != DBNull.Value
                        ? Convert.ToInt32(reader["stock_quantity"])
                        : 50,

                    // convert VARBINARY image → Base64
                    image = reader["image"] != DBNull.Value
                        ? Convert.ToBase64String((byte[])reader["image"])
                        : null
                });
            }

            coon.Close();

            return books;
        }

        // DELETE BOOK
        public void deleteBook(int id)
        {
            coon.Open();

            string query = "DELETE FROM books WHERE book_id=@id";

            SqlCommand cmd = new SqlCommand(query, coon);
            cmd.Parameters.AddWithValue("@id", id);

            cmd.ExecuteNonQuery();
            coon.Close();
        }

        // UPDATE BOOK (now includes stock_quantity)
        public void updateBook(int id, string title, string author, string description, decimal price, int stock_quantity)
        {
            coon.Open();

            string query = @"UPDATE books 
                             SET title=@title,
                                 author=@author,
                                 description=@description,
                                 price=@price,
                                 stock_quantity=@stock_quantity
                             WHERE book_id=@id";

            SqlCommand cmd = new SqlCommand(query, coon);

            cmd.Parameters.AddWithValue("@title", title);
            cmd.Parameters.AddWithValue("@author", author);
            cmd.Parameters.AddWithValue("@description", description);
            cmd.Parameters.AddWithValue("@price", price);
            cmd.Parameters.AddWithValue("@stock_quantity", stock_quantity);
            cmd.Parameters.AddWithValue("@id", id);

            cmd.ExecuteNonQuery();
            coon.Close();
        }

        // DECREMENT STOCK — used inside a transaction from OrdersController
        // Returns false if stock is insufficient or book not found
        public bool decrementStock(SqlConnection con, SqlTransaction tx, int bookId, int quantity)
        {
            // Lock the row and check stock atomically
            string checkQuery = "SELECT stock_quantity FROM books WITH (UPDLOCK, ROWLOCK) WHERE book_id = @BookId";
            SqlCommand checkCmd = new SqlCommand(checkQuery, con, tx);
            checkCmd.Parameters.AddWithValue("@BookId", bookId);

            object result = checkCmd.ExecuteScalar();
            if (result == null || result == DBNull.Value) return false;

            int currentStock = Convert.ToInt32(result);
            if (currentStock < quantity) return false;

            string updateQuery = "UPDATE books SET stock_quantity = stock_quantity - @Qty WHERE book_id = @BookId";
            SqlCommand updateCmd = new SqlCommand(updateQuery, con, tx);
            updateCmd.Parameters.AddWithValue("@Qty", quantity);
            updateCmd.Parameters.AddWithValue("@BookId", bookId);
            updateCmd.ExecuteNonQuery();

            return true;
        }
    }
}
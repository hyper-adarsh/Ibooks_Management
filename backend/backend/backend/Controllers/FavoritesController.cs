using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using backend.models;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FavoritesController : ControllerBase
    {
        private string GetConnectionString() =>
            "Data Source=ADARSH\\SQLEXPRESS;Initial Catalog=Acadamicpro;Integrated Security=True;TrustServerCertificate=True";

        // GET /api/Favorites/user/{email}
        [HttpGet("user/{email}")]
        public IActionResult GetFavorites(string email)
        {
            var list = new List<FavoriteDto>();
            using var con = new SqlConnection(GetConnectionString());
            var cmd = new SqlCommand(
                "SELECT favorite_id,email,book_title,description,price,image FROM favorites WHERE email=@Email ORDER BY added_on DESC",
                con);
            cmd.Parameters.AddWithValue("@Email", email);
            con.Open();
            var reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                list.Add(new FavoriteDto
                {
                    FavoriteId  = Convert.ToInt32(reader["favorite_id"]),
                    Email       = reader["email"].ToString(),
                    BookTitle   = reader["book_title"].ToString(),
                    Description = reader["description"].ToString(),
                    Price       = Convert.ToDecimal(reader["price"]),
                    Image       = reader["image"].ToString()
                });
            }
            con.Close();
            return Ok(list);
        }

        // POST /api/Favorites
        [HttpPost]
        public IActionResult AddFavorite([FromBody] AddFavoriteDto model)
        {
            using var con = new SqlConnection(GetConnectionString());

            // prevent duplicates
            var checkCmd = new SqlCommand(
                "SELECT COUNT(*) FROM favorites WHERE email=@Email AND book_title=@Title", con);
            checkCmd.Parameters.AddWithValue("@Email", model.Email);
            checkCmd.Parameters.AddWithValue("@Title", model.BookTitle);
            con.Open();
            int exists = (int)checkCmd.ExecuteScalar();
            if (exists > 0)
                return Ok(new { message = "Already in favorites" });

            var cmd = new SqlCommand(
                "INSERT INTO favorites(email,book_title,description,price,image) VALUES(@Email,@Title,@Desc,@Price,@Image)",
                con);
            cmd.Parameters.AddWithValue("@Email", model.Email);
            cmd.Parameters.AddWithValue("@Title", model.BookTitle);
            cmd.Parameters.AddWithValue("@Desc",  string.IsNullOrEmpty(model.Description) ? (object)DBNull.Value : model.Description);
            cmd.Parameters.AddWithValue("@Price", model.Price);
            cmd.Parameters.AddWithValue("@Image", string.IsNullOrEmpty(model.Image) ? (object)DBNull.Value : model.Image);
            cmd.ExecuteNonQuery();
            con.Close();
            return Ok(new { message = "Added to favorites" });
        }

        // DELETE /api/Favorites/{id}
        [HttpDelete("{id}")]
        public IActionResult RemoveFavorite(int id)
        {
            using var con = new SqlConnection(GetConnectionString());
            var cmd = new SqlCommand("DELETE FROM favorites WHERE favorite_id=@Id", con);
            cmd.Parameters.AddWithValue("@Id", id);
            con.Open();
            int rows = cmd.ExecuteNonQuery();
            con.Close();
            if (rows == 0) return NotFound(new { message = "Favorite not found" });
            return Ok(new { message = "Removed from favorites" });
        }

        // DELETE /api/Favorites/user/{email}/book/{title}  – used by toggle
        [HttpDelete("user/{email}/book/{title}")]
        public IActionResult RemoveByTitle(string email, string title)
        {
            using var con = new SqlConnection(GetConnectionString());
            var cmd = new SqlCommand(
                "DELETE FROM favorites WHERE email=@Email AND book_title=@Title", con);
            cmd.Parameters.AddWithValue("@Email", email);
            cmd.Parameters.AddWithValue("@Title", title);
            con.Open();
            cmd.ExecuteNonQuery();
            con.Close();
            return Ok(new { message = "Removed from favorites" });
        }
    }
}

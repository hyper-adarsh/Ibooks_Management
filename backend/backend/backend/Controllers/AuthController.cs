using backend.models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using BCrypt.Net;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IConfiguration _configuration;

        public AuthController(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        [HttpPost("register")]
        public IActionResult Register([FromBody] RegisterDto model)
        {
            if (string.IsNullOrEmpty(model.Email) || string.IsNullOrEmpty(model.Password))
                return BadRequest(new { message = "Invalid data" });

            string hashedPassword = BCrypt.Net.BCrypt.HashPassword(model.Password);

            using SqlConnection con = new SqlConnection(
              _configuration.GetConnectionString("Connection")
             );

            string checkQuery = "SELECT COUNT(*) FROM users WHERE email = @Email";
            SqlCommand checkCmd = new SqlCommand(checkQuery, con);
            checkCmd.Parameters.AddWithValue("@Email", model.Email);

            con.Open();
            int exists = (int)checkCmd.ExecuteScalar();

            if (exists > 0)
                return BadRequest(new { message = "Email already registered" });

            string query = @"INSERT INTO users (name, email, password, phone, address, role)
                         VALUES (@Name, @Email, @Password, @Phone, @Address, 'User')";

            SqlCommand cmd = new SqlCommand(query, con);
            cmd.Parameters.AddWithValue("@Name", model.Name);
            cmd.Parameters.AddWithValue("@Email", model.Email);
            cmd.Parameters.AddWithValue("@Password", hashedPassword);
            cmd.Parameters.AddWithValue("@Phone", model.Phone);
            cmd.Parameters.AddWithValue("@Address", model.Address);

            cmd.ExecuteNonQuery();
            con.Close();

            return Ok(new { message = "User registered successfully" });
        }


        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginDtocs model)
        {
            if (string.IsNullOrEmpty(model.Email) || string.IsNullOrEmpty(model.Password))
                return BadRequest(new { message = "Email and password are required" });

            using SqlConnection con = new SqlConnection(
                _configuration.GetConnectionString("Connection")
            );

            string query = "SELECT name, password, role, phone, address FROM users WHERE email = @Email";

            SqlCommand cmd = new SqlCommand(query, con);
            cmd.Parameters.AddWithValue("@Email", model.Email);

            con.Open();
            SqlDataReader reader = cmd.ExecuteReader();

            if (!reader.Read())
            {
                con.Close();
                return Unauthorized(new { message = "User not registered. Please sign up." });
            }

            string name    = reader["name"].ToString();
            string storedHash = reader["password"].ToString();
            string role    = reader["role"].ToString();
            string phone   = reader["phone"] != DBNull.Value ? reader["phone"].ToString() : "";
            string address = reader["address"] != DBNull.Value ? reader["address"].ToString() : "";

            con.Close();

            bool isPasswordValid = BCrypt.Net.BCrypt.Verify(model.Password, storedHash);

            if (!isPasswordValid)
                return Unauthorized(new { message = "Invalid email or password" });

            return Ok(new
            {
                message = "login successful",
                user = new
                {
                    name    = name,
                    email   = model.Email,
                    role    = role,
                    phone   = phone,
                    address = address
                },
                role = role
            });
        }
    }
}
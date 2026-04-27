using HR_WebApplication.Data;
using Microsoft.AspNetCore.Mvc;
using HR_WebApplication.Models;
using HR_WebApplication.Models.DTO;
namespace HR_WebApplication.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private object loginData;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("signup")]
        public IActionResult SignUp([FromBody] SignupRequest request)
        {
            var existingUser = _context.Users
                   .FirstOrDefault(u => u.Email == request.Email);

            if (existingUser != null)
                return BadRequest("Email already exists");
            var newUser = new User
            {
                Name = request.Name,
                Email = request.Email,
                Password = request.Password
            };
            _context.Users.Add(newUser);
            _context.SaveChanges();

            return Ok("Account created successfully");
        }
      
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest loginData)
        {
            var user = _context.Users
                .FirstOrDefault(u => u.Email == loginData.Email && u.Password == loginData.Password);
            if (user == null)
                return Unauthorized("Invalid email or password");

            return Ok("Login successful");
        }
    }
}

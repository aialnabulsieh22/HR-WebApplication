using HR_WebApplication.Data;
using Microsoft.AspNetCore.Mvc;
using HR_WebApplication.Models;
using HR_WebApplication.Models.DTO;

namespace HR_WebApplication.Controllers
{
    [ApiController]
    [Route("api/[Controller]")]

    public class CreatedEmployeeController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CreatedEmployeeController(AppDbContext context)
        {
            _context = context;
        }
        [HttpGet]
        public IActionResult GetAll()
        {
            var employees = _context.Employees.ToList();
            return Ok(employees);
        }
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var emp = _context.Employees.Find(id);
            if (emp == null)
            {
                return NotFound();
            }
            return Ok(emp);
        }
        [HttpPost]
        public IActionResult Create([FromBody] CreateEmployeeRequest request)
        {
            if (string.IsNullOrEmpty(request.Name))
                return BadRequest("Name is Required");
            if (string.IsNullOrEmpty(request.Email))
                return BadRequest("Email is Required");
            if (string.IsNullOrEmpty(request.Department))
                return BadRequest("Department is Required");

            var emp = new Employee
            {
                Name = request.Name,
                Email = request.Email,
                JobTitle = request.JobTitle,
                Department = request.Department,
                PhoneNumber = request.PhoneNumber,
                Status = request.Status,
                CreatedDate = DateTime.UtcNow
            };
            _context.Employees.Add(emp);
            _context.SaveChanges();
            return Ok(emp);
        }
        [HttpDelete("{id}")]
        public IActionResult DeleteById(int id)
        {
            var emp = _context.Employees.Find(id);
            if (emp == null)
            {
                return NotFound();
            }
            _context.Employees.Remove(emp);
            _context.SaveChanges();
            return Ok("Employee deleted successfully");
        }
        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] CreateEmployeeRequest request)
        {
            var existingEmp = _context.Employees.Find(id);
            if (existingEmp == null)
            {
                return NotFound();
            }
            existingEmp.Name = request.Name;
            existingEmp.Email = request.Email;
            existingEmp.JobTitle = request.JobTitle;
            existingEmp.Department = request.Department;
            existingEmp.PhoneNumber = request.PhoneNumber;
            existingEmp.Status = request.Status;
            _context.SaveChanges();
            return Ok(existingEmp);
        }
    }
}

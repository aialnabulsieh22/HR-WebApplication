using System.Security.Cryptography.Pkcs;
using HR_WebApplication.Data;
using Microsoft.AspNetCore.Mvc;
using HR_WebApplication.Models;

namespace HR_WebApplication.Controllers
{
    [ApiController]
    [Route("api/[Controller]")]
    public class EmployeesController : ControllerBase
    {
        private readonly AppDbContext _context;
      
        public EmployeesController(AppDbContext context)
        {
            _context = context;
        }
        [HttpGet]
        public IActionResult GetAll()
        {
            var employee = _context.Employees.ToList();
            return Ok(employee);
        }
        [HttpGet("{id}")]
        public IActionResult GetbyId(int id)
        {
            var emp = _context.Employees.Find(id);
            if (emp == null)
            {
                return NotFound();
            }
            return Ok(emp);
        }
        [HttpPost]
        public IActionResult Add(Employee emp)
            {
                if (string.IsNullOrEmpty(emp.Name) ||
                    string.IsNullOrEmpty(emp.Email) )
                {
                    return BadRequest("Missing required fields");
                }

                _context.Employees.Add(emp);
            _context.SaveChanges();
            return Ok(emp);

        }
        [HttpPut("{id}")]
        public IActionResult Update(int id, Employee emp)
        {
            var existingEmp = _context.Employees.Find(id);
            if (existingEmp == null)
            {
                return NotFound();
            }
            existingEmp.Name = emp.Name;
           // existingEmp.Salary = emp.Salary;
            existingEmp.JobTitle = emp.JobTitle;
           // existingEmp.JobDesc = emp.JobDesc;
            existingEmp.Email = emp.Email;
            //existingEmp.Age = emp.Age;
            _context.SaveChanges();
            return Ok(existingEmp);
        }
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var emp = _context.Employees.Find(id);
            if (emp == null)
                return NotFound();

            _context.Employees.Remove(emp);
            _context.SaveChanges();
            return Ok("Deleted");
        }
       
    }
        }

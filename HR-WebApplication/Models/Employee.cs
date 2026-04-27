namespace HR_WebApplication.Models
{
    public class Employee
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string? Email { get; set; }
        public string? JobTitle { get; set; }
        public string? Department { get; set; }
        public string? PhoneNumber { get; set; }
        public string? Status { get; set; }
        public DateTime? CreatedDate { get; set; }

        public string? JobDesc { get; set; }
        public int? Age { get; set; }
        public string? Gender { get; set; }
        public int? Salary { get; set; }




    }

}
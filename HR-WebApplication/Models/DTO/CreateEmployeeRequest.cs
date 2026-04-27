namespace HR_WebApplication.Models.DTO
{
    public class CreateEmployeeRequest
    {
        public string Name { get; set; }
        public string Email { get; set; }
        public string JobTitle { get; set; }  
        public string Department { get; set; }
        public string PhoneNumber { get; set; }
        public string Status { get; set; }
        public DateTime CreatedDate { get; set; }
       
    }
}

using Microsoft.EntityFrameworkCore;
using HR_WebApplication.Models;
namespace HR_WebApplication.Data
{
    public class AppDbContext : DbContext
    {
       public AppDbContext(DbContextOptions<AppDbContext> options):base(options)
        {
        }
        public AppDbContext()
        {
            
        }
        public DbSet<Models.Employee> Employees { get; set; }
        public DbSet<Models.User> Users { get; set; }

        
    }

   
}

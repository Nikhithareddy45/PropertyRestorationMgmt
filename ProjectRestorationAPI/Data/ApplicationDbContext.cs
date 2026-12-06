using Microsoft.EntityFrameworkCore;
using PropertyRestorationAPI.Models;

namespace PropertyRestorationAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(
            DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Customer> Customers { get; set; }
        public DbSet<Property> Properties { get; set; }
        public DbSet<Technician> Technicians { get; set; }
        public DbSet<RepairRequest> RepairRequests{ get; set; }
        public DbSet<WorkOrder> WorkOrders { get; set; }

    }

}
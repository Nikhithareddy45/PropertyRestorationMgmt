
namespace PropertyRestorationAPI.Models
{
    public class RepairRequest
    {
        public int RepairRequestId { get; set; }
        public string Description { get; set; } = string.Empty;
        public string DamageType { get; set; } = string.Empty;
        public string Priority { get; set; } = "Medium";
        public string Status { get; set; } = "Pending";
        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
        public int PropertyId { get; set; }
        public Property? Property { get; set; }
    }
}

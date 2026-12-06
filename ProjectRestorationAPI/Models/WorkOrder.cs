
namespace PropertyRestorationAPI.Models
{
    public class WorkOrder
    {
        public int WorkOrderId { get; set; }
        public DateTime AssignedDate { get; set; } = DateTime.UtcNow;
        public DateTime? CompletionDate { get; set; }
        public string Status { get; set; } = "Assigned";
        public string Notes { get; set; } = string.Empty;
        // Foreign key to RepairRequest
        public int RepairRequestId { get; set; }
        public RepairRequest? RepairRequest { get; set; }
        // Foreign key to Technician
        public int TechnicianId { get; set; }
        public Technician? Technician { get; set; }
    }
}

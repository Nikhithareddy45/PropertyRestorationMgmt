
namespace PropertyRestorationAPI.Models
{
    public class Technician
    {
        public int TechnicianId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string Specialization { get; set; } = string.Empty;
        public int ExperienceYears { get; set; }
        public bool IsAvailable { get; set; } = true;
    }
}

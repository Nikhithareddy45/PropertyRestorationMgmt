
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PropertyRestorationAPI.Data;
using PropertyRestorationAPI.Models;

namespace PropertyRestorationAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TechniciansController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public TechniciansController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/technicians
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Technician>>> GetTechnicians()
        {
            var technicians = await _context.Technicians.ToListAsync();

            return Ok(technicians);
        }

        // GET: api/technicians/1
        [HttpGet("{id}")]
        public async Task<ActionResult<Technician>> GetTechnician(int id)
        {
            var technician = await _context.Technicians.FindAsync(id);

            if (technician == null)
            {
                return NotFound();
            }

            return Ok(technician);
        }

        // POST: api/technicians
        [HttpPost]
        public async Task<ActionResult<Technician>> CreateTechnician(
            Technician technician)
        {
            _context.Technicians.Add(technician);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetTechnician),
                new { id = technician.TechnicianId },
                technician
            );
        }

        // PUT: api/technicians/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTechnician(
            int id, Technician technician)
        {
            if (id != technician.TechnicianId)
            {
                return BadRequest();
            }

            var existingTechnician =
                await _context.Technicians.FindAsync(id);

            if (existingTechnician == null)
            {
                return NotFound();
            }

            existingTechnician.Name = technician.Name;
            existingTechnician.Email = technician.Email;
            existingTechnician.Phone = technician.Phone;
            existingTechnician.Specialization = technician.Specialization;
            existingTechnician.ExperienceYears = technician.ExperienceYears;
            existingTechnician.IsAvailable = technician.IsAvailable;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/technicians/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTechnician(int id)
        {
            var technician =
                await _context.Technicians.FindAsync(id);

            if (technician == null)
            {
                return NotFound();
            }

            _context.Technicians.Remove(technician);

            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}

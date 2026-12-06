
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PropertyRestorationAPI.Data;
using PropertyRestorationAPI.Models;

namespace PropertyRestorationAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RepairRequestsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public RepairRequestsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/repairrequests
        [HttpGet]
        public async Task<ActionResult<IEnumerable<RepairRequest>>> GetRepairRequests()
        {
            var requests = await _context.RepairRequests
                .Include(r => r.Property)
                .ToListAsync();

            return Ok(requests);
        }

        // GET: api/repairrequests/1
        [HttpGet("{id}")]
        public async Task<ActionResult<RepairRequest>> GetRepairRequest(int id)
        {
            var request = await _context.RepairRequests
                .Include(r => r.Property)
                .FirstOrDefaultAsync(r => r.RepairRequestId == id);

            if (request == null)
            {
                return NotFound();
            }

            return Ok(request);
        }

        // POST: api/repairrequests
        [HttpPost]
        public async Task<ActionResult<RepairRequest>> CreateRepairRequest(
            RepairRequest request)
        {
            var propertyExists = await _context.Properties
                .AnyAsync(p => p.PropertyId == request.PropertyId);

            if (!propertyExists)
            {
                return BadRequest("Property does not exist.");
            }

            request.CreatedDate = DateTime.UtcNow;

            _context.RepairRequests.Add(request);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetRepairRequest),
                new { id = request.RepairRequestId },
                request
            );
        }

        // PUT: api/repairrequests/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateRepairRequest(
            int id, RepairRequest request)
        {
            if (id != request.RepairRequestId)
            {
                return BadRequest();
            }

            var existingRequest =
                await _context.RepairRequests.FindAsync(id);

            if (existingRequest == null)
            {
                return NotFound();
            }

            var propertyExists = await _context.Properties
                .AnyAsync(p => p.PropertyId == request.PropertyId);

            if (!propertyExists)
            {
                return BadRequest("Property does not exist.");
            }

            existingRequest.Description = request.Description;
            existingRequest.DamageType = request.DamageType;
            existingRequest.Priority = request.Priority;
            existingRequest.Status = request.Status;
            existingRequest.PropertyId = request.PropertyId;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/repairrequests/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRepairRequest(int id)
        {
            var request = await _context.RepairRequests.FindAsync(id);

            if (request == null)
            {
                return NotFound();
            }

            _context.RepairRequests.Remove(request);

            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}

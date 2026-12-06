
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PropertyRestorationAPI.Data;
using PropertyRestorationAPI.Models;

namespace PropertyRestorationAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class WorkOrdersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public WorkOrdersController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/workorders
        [HttpGet]
        public async Task<ActionResult<IEnumerable<WorkOrder>>> GetWorkOrders()
        {
            var workOrders = await _context.WorkOrders
                .Include(w => w.RepairRequest)
                .Include(w => w.Technician)
                .ToListAsync();

            return Ok(workOrders);
        }

        // GET: api/workorders/1
        [HttpGet("{id}")]
        public async Task<ActionResult<WorkOrder>> GetWorkOrder(int id)
        {
            var workOrder = await _context.WorkOrders
                .Include(w => w.RepairRequest)
                .Include(w => w.Technician)
                .FirstOrDefaultAsync(w => w.WorkOrderId == id);

            if (workOrder == null)
            {
                return NotFound();
            }

            return Ok(workOrder);
        }

        // POST: api/workorders
        [HttpPost]
        public async Task<ActionResult<WorkOrder>> CreateWorkOrder(
            WorkOrder workOrder)
        {
            var repairRequestExists = await _context.RepairRequests
                .AnyAsync(r => r.RepairRequestId == workOrder.RepairRequestId);

            if (!repairRequestExists)
            {
                return BadRequest("Repair request does not exist.");
            }

            var technicianExists = await _context.Technicians
                .AnyAsync(t => t.TechnicianId == workOrder.TechnicianId);

            if (!technicianExists)
            {
                return BadRequest("Technician does not exist.");
            }

            workOrder.AssignedDate = DateTime.UtcNow;

            _context.WorkOrders.Add(workOrder);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetWorkOrder),
                new { id = workOrder.WorkOrderId },
                workOrder
            );
        }

        // PUT: api/workorders/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateWorkOrder(
            int id, WorkOrder workOrder)
        {
            if (id != workOrder.WorkOrderId)
            {
                return BadRequest();
            }

            var existingWorkOrder =
                await _context.WorkOrders.FindAsync(id);

            if (existingWorkOrder == null)
            {
                return NotFound();
            }

            var repairRequestExists = await _context.RepairRequests
                .AnyAsync(r => r.RepairRequestId == workOrder.RepairRequestId);

            if (!repairRequestExists)
            {
                return BadRequest("Repair request does not exist.");
            }

            var technicianExists = await _context.Technicians
                .AnyAsync(t => t.TechnicianId == workOrder.TechnicianId);

            if (!technicianExists)
            {
                return BadRequest("Technician does not exist.");
            }

            existingWorkOrder.RepairRequestId = workOrder.RepairRequestId;
            existingWorkOrder.TechnicianId = workOrder.TechnicianId;
            existingWorkOrder.Status = workOrder.Status;
            existingWorkOrder.Notes = workOrder.Notes;
            existingWorkOrder.CompletionDate = workOrder.CompletionDate;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/workorders/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteWorkOrder(int id)
        {
            var workOrder = await _context.WorkOrders.FindAsync(id);

            if (workOrder == null)
            {
                return NotFound();
            }

            _context.WorkOrders.Remove(workOrder);

            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}

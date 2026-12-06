
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PropertyRestorationAPI.Data;
using PropertyRestorationAPI.Models;

namespace PropertyRestorationAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PropertiesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public PropertiesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/properties
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Property>>> GetProperties()
        {
            var properties = await _context.Properties
                .Include(p => p.Customer)
                .ToListAsync();

            return Ok(properties);
        }

        // GET: api/properties/1
        [HttpGet("{id}")]
        public async Task<ActionResult<Property>> GetProperty(int id)
        {
            var property = await _context.Properties
                .Include(p => p.Customer)
                .FirstOrDefaultAsync(p => p.PropertyId == id);

            if (property == null)
            {
                return NotFound();
            }

            return Ok(property);
        }

        // POST: api/properties
        [HttpPost]
        public async Task<ActionResult<Property>> CreateProperty(Property property)
        {
            var customerExists = await _context.Customers
                .AnyAsync(c => c.CustomerId == property.CustomerId);

            if (!customerExists)
            {
                return BadRequest("Customer does not exist.");
            }

            _context.Properties.Add(property);
            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetProperty),
                new { id = property.PropertyId },
                property
            );
        }

        // PUT: api/properties/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateProperty(
            int id, Property property)
        {
            if (id != property.PropertyId)
            {
                return BadRequest();
            }

            var existingProperty = await _context.Properties.FindAsync(id);

            if (existingProperty == null)
            {
                return NotFound();
            }

            var customerExists = await _context.Customers
                .AnyAsync(c => c.CustomerId == property.CustomerId);

            if (!customerExists)
            {
                return BadRequest("Customer does not exist.");
            }

            existingProperty.Address = property.Address;
            existingProperty.City = property.City;
            existingProperty.State = property.State;
            existingProperty.PropertyType = property.PropertyType;
            existingProperty.CustomerId = property.CustomerId;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/properties/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProperty(int id)
        {
            var property = await _context.Properties.FindAsync(id);

            if (property == null)
            {
                return NotFound();
            }

            _context.Properties.Remove(property);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}

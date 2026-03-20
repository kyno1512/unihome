using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ba_unihome.Models;

namespace Ba_unihome.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly UnihomeContext _context;

        public UsersController(UnihomeContext context)
        {
            _context = context;
        }

        // GET: api/Users
        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetUsers()
        {
            var users = await _context.NguoiDungs
                .Include(u => u.Role)
                .Select(u => new
                {
                    u.UserId,
                    u.Email,
                    u.FullName,
                    u.IsActive,
                    u.RoleId,
                    RoleName = u.Role != null ? u.Role.RoleName : "User",
                    u.CreatedAt,
                    u.UpdatedAt
                })
                .ToListAsync();

            return Ok(users);
        }

        // GET: api/Users/5
        [HttpGet("{id}")]
        public async Task<ActionResult<object>> GetUser(long id)
        {
            var user = await _context.NguoiDungs
                .Include(u => u.Role)
                .Where(u => u.UserId == id)
                .Select(u => new
                {
                    u.UserId,
                    u.Email,
                    u.FullName,
                    u.IsActive,
                    u.RoleId,
                    RoleName = u.Role != null ? u.Role.RoleName : "User"
                })
                .FirstOrDefaultAsync();

            if (user == null)
            {
                return NotFound(new { Error = "User not found" });
            }

            return Ok(user);
        }

        // PUT: api/Users/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutUser(long id, [FromBody] UserUpdateRequest request)
        {
            var user = await _context.NguoiDungs.FindAsync(id);
            if (user == null)
            {
                return NotFound(new { Error = "User not found" });
            }

            user.FullName = request.FullName;
            user.IsActive = request.IsActive;
            user.RoleId = request.RoleId;
            user.UpdatedAt = DateTime.Now;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!UserExists(id))
                {
                    return NotFound(new { Error = "User not found" });
                }
                else
                {
                    throw;
                }
            }

            return Ok(new { Message = "User updated successfully" });
        }

        // DELETE: api/Users/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(long id)
        {
            var user = await _context.NguoiDungs.FindAsync(id);
            if (user == null)
            {
                return NotFound(new { Error = "User not found" });
            }

            try
            {
                _context.NguoiDungs.Remove(user);
                await _context.SaveChangesAsync();
                return Ok(new { Message = "User deleted successfully" });
            }
            catch (Exception ex)
            {
                // Likely a foreign key constraint violation (e.g., user has created rooms or reviews)
                return StatusCode(500, new { Error = "Cannot delete user. They might have related data in the system. Consider disabling the account instead.", Details = ex.Message });
            }
        }

        private bool UserExists(long id)
        {
            return _context.NguoiDungs.Any(e => e.UserId == id);
        }
    }

    public class UserUpdateRequest
    {
        public string? FullName { get; set; }
        public bool? IsActive { get; set; }
        public int? RoleId { get; set; }
    }
}

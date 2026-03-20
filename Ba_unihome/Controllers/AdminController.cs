using Ba_unihome.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Ba_unihome.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AdminController : ControllerBase
    {
        private readonly UnihomeContext _context;

        public AdminController(UnihomeContext context)
        {
            _context = context;
        }

        [HttpGet("dashboard-stats")]
        public async Task<IActionResult> GetDashboardStats()
        {
            try
            {
                var totalRooms = await _context.ChoOs.CountAsync();
                var avgPrice = await _context.ChoOs.AverageAsync(c => c.MonthlyPrice) ?? 0;
                var totalUsers = await _context.NguoiDungs.CountAsync();
                var searchCount = await _context.HoSoNguoiDungs.CountAsync(); // Using profile creation as a mock for 'searches' or 'activity'

                return Ok(new
                {
                    TotalRooms = totalRooms,
                    AveragePrice = avgPrice,
                    TotalUsers = totalUsers,
                    TotalSearches = searchCount
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }
    }
}

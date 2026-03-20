using Ba_unihome.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
using System.Threading.Tasks;

namespace Ba_unihome.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FavoritesController : ControllerBase
    {
        private readonly UnihomeContext _context;

        public FavoritesController(UnihomeContext context)
        {
            _context = context;
        }

        // GET: api/Favorites/list/{userId}
        [HttpGet("list/{userId}")]
        public async Task<IActionResult> GetUserFavorites(long userId)
        {
            try
            {
                var favorites = await _context.YeuThiches
                    .Where(f => f.UserId == userId)
                    .Select(f => f.AccommodationId)
                    .ToListAsync();

                return Ok(favorites);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        // POST: api/Favorites/Toggle
        [HttpPost("Toggle")]
        public async Task<IActionResult> ToggleFavorite([FromBody] FavoriteDto request)
        {
            try
            {
                if (request.UserId <= 0 || request.AccommodationId <= 0)
                {
                    return BadRequest("Invalid UserId or AccommodationId");
                }

                var existingFav = await _context.YeuThiches
                    .FirstOrDefaultAsync(f => f.UserId == request.UserId && f.AccommodationId == request.AccommodationId);

                if (existingFav != null)
                {
                    // Remove if it exists
                    _context.YeuThiches.Remove(existingFav);
                    await _context.SaveChangesAsync();
                    return Ok(new { Message = "Đã bỏ yêu thích", IsFavorite = false });
                }
                else
                {
                    // Add if it doesn't exist
                    var newFav = new YeuThich
                    {
                        UserId = request.UserId,
                        AccommodationId = request.AccommodationId,
                        CreatedAt = DateTime.Now
                    };
                    _context.YeuThiches.Add(newFav);
                    await _context.SaveChangesAsync();
                    return Ok(new { Message = "Đã thêm vào yêu thích", IsFavorite = true });
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        // GET: api/Favorites/details/{userId} - Lấy chi tiết phòng yêu thích
        [HttpGet("details/{userId}")]
        public async Task<IActionResult> GetUserFavoriteDetails(long userId)
        {
            try
            {
                var favorites = await _context.YeuThiches
                    .Where(f => f.UserId == userId)
                    .Join(_context.ChoOs.Include(c => c.Type),
                        f => f.AccommodationId,
                        c => c.AccommodationId,
                        (f, c) => new
                        {
                            c.AccommodationId,
                            c.Name,
                            c.Address,
                            c.MonthlyPrice,
                            TypeName = c.Type != null ? c.Type.TypeName : null,
                            FavoritedAt = f.CreatedAt
                        })
                    .OrderByDescending(x => x.FavoritedAt)
                    .ToListAsync();

                return Ok(favorites);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }
    }

    public class FavoriteDto
    {
        public long UserId { get; set; }
        public long AccommodationId { get; set; }
    }
}

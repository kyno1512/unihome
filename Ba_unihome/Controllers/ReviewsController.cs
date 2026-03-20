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
    public class ReviewsController : ControllerBase
    {
        private readonly UnihomeContext _context;

        public ReviewsController(UnihomeContext context)
        {
            _context = context;
        }

        // GET: api/Reviews/{accommodationId}
        [HttpGet("{accommodationId}")]
        public async Task<IActionResult> GetReviewsByAccommodation(long accommodationId)
        {
            try
            {
                var reviews = await _context.PhanHoiNguoiDungs
                    .Where(r => r.AccommodationId == accommodationId)
                    .OrderByDescending(r => r.FeedbackId) // Latest first if ID is sequential
                    .Select(r => new
                    {
                        r.FeedbackId,
                        r.AccommodationId,
                        r.UserId,
                        r.Rating,
                        r.Comment,
                        // Attempt to fetch user info if linked, otherwise default
                        UserName = _context.NguoiDungs.Where(u => u.UserId == r.UserId).Select(u => u.FullName).FirstOrDefault() ?? "Ẩn danh"
                    })
                    .ToListAsync();

                return Ok(reviews);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        // POST: api/Reviews
        [HttpPost]
        public async Task<IActionResult> AddReview([FromBody] ReviewDto request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                // Temporary simple ID generation
                long newId = await _context.PhanHoiNguoiDungs.MaxAsync(r => (long?)r.FeedbackId) ?? 0;
                newId += 1;

                var review = new PhanHoiNguoiDung
                {
                    FeedbackId = newId,
                    UserId = request.UserId,
                    AccommodationId = request.AccommodationId,
                    Rating = request.Rating,
                    Comment = request.Comment,
                    IsChosen = true
                };

                _context.PhanHoiNguoiDungs.Add(review);
                await _context.SaveChangesAsync();

                return Ok(new { Message = "Đánh giá đã được thêm thành công", FeedbackId = newId });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }
    }

    public class ReviewDto
    {
        public long UserId { get; set; }
        public long AccommodationId { get; set; }
        public byte Rating { get; set; }
        public string Comment { get; set; }
    }
}

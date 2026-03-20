using Ba_unihome.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Ba_unihome.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChoOController : ControllerBase
    {
        private readonly UnihomeContext _context;

        public ChoOController(UnihomeContext context)
        {
            _context = context;
        }

        [HttpGet("types")]
        public async Task<IActionResult> GetTypes()
        {
            try
            {
                var types = await _context.LoaiHinhNoiOs.ToListAsync();
                return Ok(types);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        // GET api/choo/amenities - Lấy danh sách tiện ích
        [HttpGet("amenities")]
        public async Task<IActionResult> GetAmenities()
        {
            try
            {
                var amenities = await _context.TienNghis.ToListAsync();
                return Ok(amenities);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        // GET api/choo/security - Lấy danh sách tính năng an ninh
        [HttpGet("security")]
        public async Task<IActionResult> GetSecurity()
        {
            try
            {
                var security = await _context.TinhNangAnNinhs.ToListAsync();
                return Ok(security);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> CreateChoO([FromBody] ChoODto request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var newChoO = new ChoO
                {
                    // Generate a new ID based on current max + 1
                    AccommodationId = (await _context.ChoOs.MaxAsync(c => (long?)c.AccommodationId) ?? 0) + 1,
                    Name = request.Name,
                    Address = request.Address,
                    MonthlyPrice = request.MonthlyPrice,
                    AreaM2 = request.AreaM2,
                    MaxPeople = request.MaxPeople,
                    Description = request.Description,
                    TypeId = request.TypeId
                };

                _context.ChoOs.Add(newChoO);
                await _context.SaveChangesAsync();

                return CreatedAtAction(nameof(CreateChoO), new { id = newChoO.AccommodationId }, newChoO);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        [HttpGet]
        public async Task<IActionResult> GetChoOs()
        {
            try
            {
                var rooms = await _context.ChoOs
                    .Include(c => c.Type)
                    .Select(c => new
                    {
                        c.AccommodationId,
                        c.Name,
                        c.Address,
                        c.MonthlyPrice,
                        c.AreaM2,
                        c.MaxPeople,
                        c.Description,
                        c.TypeId,
                        TypeName = c.Type != null ? c.Type.TypeName : null
                    })
                    .OrderByDescending(c => c.AccommodationId)
                    .ToListAsync();
                
                return Ok(rooms);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetChoOById(long id)
        {
            try
            {
                var room = await _context.ChoOs
                    .Include(c => c.Type)
                    .Where(c => c.AccommodationId == id)
                    .Select(c => new
                    {
                        c.AccommodationId,
                        c.Name,
                        c.Address,
                        c.MonthlyPrice,
                        c.AreaM2,
                        c.MaxPeople,
                        c.Description,
                        c.TypeId,
                        TypeName = c.Type != null ? c.Type.TypeName : null,
                        Amenities = _context.TienNghiNoiOs
                            .Where(tn => tn.AccommodationId == c.AccommodationId)
                            .Join(_context.TienNghis,
                                tn => tn.AmenityId,
                                a => a.AmenityId,
                                (tn, a) => new { a.AmenityId, a.AmenityName })
                            .ToList(),
                        SecurityFeatures = _context.TinhNangAnNinhNoiOs
                            .Where(sn => sn.AccommodationId == c.AccommodationId)
                            .Join(_context.TinhNangAnNinhs,
                                sn => sn.SecurityId,
                                s => s.SecurityId,
                                (sn, s) => new { s.SecurityId, s.SecurityName })
                            .ToList()
                    })
                    .FirstOrDefaultAsync();

                if (room == null)
                {
                    return NotFound(new { Error = "Room not found" });
                }

                return Ok(room);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateChoO(long id, [FromBody] ChoODto request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var room = await _context.ChoOs.FindAsync(id);
                if (room == null)
                {
                    return NotFound(new { Error = "Room not found" });
                }

                room.Name = request.Name;
                room.Address = request.Address;
                room.MonthlyPrice = request.MonthlyPrice;
                room.AreaM2 = request.AreaM2;
                room.MaxPeople = request.MaxPeople;
                room.Description = request.Description;
                room.TypeId = request.TypeId;

                await _context.SaveChangesAsync();
                return Ok(room);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteChoO(long id)
        {
            try
            {
                var room = await _context.ChoOs.FindAsync(id);
                if (room == null)
                {
                    return NotFound(new { Error = "Room not found" });
                }

                _context.ChoOs.Remove(room);
                await _context.SaveChangesAsync();
                return Ok(new { Message = "Room deleted successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Cannot delete room due to foreign key constraints or other database error.", Details = ex.Message });
            }
        }

        [HttpPost("upload")]
        public async Task<IActionResult> UploadImage(IFormFile image)
        {
            if (image == null || image.Length == 0)
            {
                return BadRequest("No image provided.");
            }

            try
            {
                var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
                if (!Directory.Exists(uploadsFolder))
                {
                    Directory.CreateDirectory(uploadsFolder);
                }

                var uniqueFileName = Guid.NewGuid().ToString() + "_" + image.FileName;
                var filePath = Path.Combine(uploadsFolder, uniqueFileName);

                using (var fileStream = new FileStream(filePath, FileMode.Create))
                {
                    await image.CopyToAsync(fileStream);
                }

                var imageUrl = $"/images/{uniqueFileName}";
                return Ok(new { imageUrl });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Error uploading image", Details = ex.Message });
            }
        }

        // GET api/choo/schools - Lấy danh sách trường học
        [HttpGet("schools")]
        public async Task<IActionResult> GetSchools()
        {
            try
            {
                var schools = await _context.TruongHocs
                    .Select(s => new
                    {
                        s.SchoolId,
                        s.SchoolName,
                        s.Address,
                        s.Lat,
                        s.Lng
                    })
                    .ToListAsync();
                return Ok(schools);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        // POST api/choo/filter - Lọc phòng theo tất cả tiêu chí
        [HttpPost("filter")]
        public async Task<IActionResult> FilterRooms([FromBody] FilterRequest request)
        {
            try
            {
                var query = _context.ChoOs
                    .Include(c => c.Type)
                    .AsQueryable();

                // 1. Lọc theo loại hình cư trú (multi-select)
                if (request.AccommodationTypes != null && request.AccommodationTypes.Count > 0)
                {
                    var types = request.AccommodationTypes.Select(t => t.ToLower()).ToList();
                    query = query.Where(c =>
                        c.Type != null &&
                        types.Any(t => c.Type.TypeName.ToLower().Contains(t)));
                }

                // 2. Lọc theo giá tối đa (chỉ hiện phòng có giá <= maxPrice)
                if (request.MaxPrice.HasValue && request.MaxPrice.Value > 0)
                {
                    query = query.Where(c => c.MonthlyPrice.HasValue && c.MonthlyPrice.Value <= request.MaxPrice.Value);
                }

                // Load rooms to memory for distance calculation & amenity/security filtering
                var rooms = await query.Select(c => new
                {
                    c.AccommodationId,
                    c.Name,
                    c.Address,
                    c.MonthlyPrice,
                    c.AreaM2,
                    c.MaxPeople,
                    c.Description,
                    c.TypeId,
                    c.Lat,
                    c.Lng,
                    TypeName = c.Type != null ? c.Type.TypeName : null
                }).ToListAsync();

                // 3. Tính khoảng cách (luôn tính khi có trường) + lọc theo khoảng cách (nếu có maxDistanceKm)
                decimal? schoolLat = null, schoolLng = null;
                if (!string.IsNullOrEmpty(request.SchoolName))
                {
                    var school = await _context.TruongHocs
                        .FirstOrDefaultAsync(s => s.SchoolName.Contains(request.SchoolName));

                    if (school != null && school.Lat.HasValue && school.Lng.HasValue)
                    {
                        schoolLat = school.Lat;
                        schoolLng = school.Lng;

                        // Chỉ lọc khoảng cách khi có maxDistanceKm
                        if (request.MaxDistanceKm.HasValue && request.MaxDistanceKm.Value > 0)
                        {
                            double maxDist = request.MaxDistanceKm.Value;

                            rooms = rooms.Where(r =>
                            {
                                if (!r.Lat.HasValue || !r.Lng.HasValue) return false;
                                double dist = HaversineDistance(
                                    (double)school.Lat.Value, (double)school.Lng.Value,
                                    (double)r.Lat.Value, (double)r.Lng.Value);
                                return dist <= maxDist;
                            }).ToList();
                        }
                    }
                }

                // 4. Lọc theo tiện ích (gần đúng: có ít nhất 1 tiện ích khớp)
                var amenityMatchCount = new Dictionary<long, int>();
                if (request.Amenities != null && request.Amenities.Count > 0)
                {
                    var requiredAmenityNames = request.Amenities;
                    var amenityIds = await _context.TienNghis
                        .Where(t => requiredAmenityNames.Contains(t.AmenityName))
                        .Select(t => t.AmenityId)
                        .ToListAsync();

                    // Count how many required amenities each room has
                    var roomAmenityMatches = await _context.TienNghiNoiOs
                        .Where(tn => amenityIds.Contains(tn.AmenityId))
                        .GroupBy(tn => tn.AccommodationId)
                        .Select(g => new { AccId = g.Key, MatchCount = g.Count() })
                        .ToListAsync();

                    foreach (var rm in roomAmenityMatches)
                        amenityMatchCount[rm.AccId] = rm.MatchCount;

                    // Chỉ giữ phòng có ít nhất 1 tiện ích khớp
                    var roomIdsWithAmenities = roomAmenityMatches.Select(r => r.AccId).ToList();
                    rooms = rooms.Where(r => roomIdsWithAmenities.Contains(r.AccommodationId)).ToList();
                }

                // 5. Lọc theo tính năng an ninh (gần đúng: có ít nhất 1 tính năng khớp)
                var securityMatchCount = new Dictionary<long, int>();
                if (request.SecurityFeatures != null && request.SecurityFeatures.Count > 0)
                {
                    var requiredSecurityNames = request.SecurityFeatures;
                    var securityIds = await _context.TinhNangAnNinhs
                        .Where(s => requiredSecurityNames.Contains(s.SecurityName))
                        .Select(s => s.SecurityId)
                        .ToListAsync();

                    var roomSecurityMatches = await _context.TinhNangAnNinhNoiOs
                        .Where(sn => securityIds.Contains(sn.SecurityId))
                        .GroupBy(sn => sn.AccommodationId)
                        .Select(g => new { AccId = g.Key, MatchCount = g.Count() })
                        .ToListAsync();

                    foreach (var rm in roomSecurityMatches)
                        securityMatchCount[rm.AccId] = rm.MatchCount;

                    var roomIdsWithSecurity = roomSecurityMatches.Select(r => r.AccId).ToList();
                    rooms = rooms.Where(r => roomIdsWithSecurity.Contains(r.AccommodationId)).ToList();
                }

                // Build response with amenity info and distance
                var roomIds = rooms.Select(r => r.AccommodationId).ToList();

                // Get amenities for filtered rooms
                var roomAmenities = await _context.TienNghiNoiOs
                    .Where(tn => roomIds.Contains(tn.AccommodationId))
                    .Join(_context.TienNghis,
                        tn => tn.AmenityId,
                        t => t.AmenityId,
                        (tn, t) => new { tn.AccommodationId, t.AmenityName })
                    .ToListAsync();

                // Get security features for filtered rooms
                var roomSecurity = await _context.TinhNangAnNinhNoiOs
                    .Where(s => roomIds.Contains(s.AccommodationId))
                    .Join(_context.TinhNangAnNinhs,
                        sn => sn.SecurityId,
                        s => s.SecurityId,
                        (sn, s) => new { sn.AccommodationId, s.SecurityName })
                    .ToListAsync();

                var result = rooms.Select(r =>
                {
                    double? distance = null;
                    if (schoolLat.HasValue && schoolLng.HasValue && r.Lat.HasValue && r.Lng.HasValue)
                    {
                        distance = HaversineDistance(
                            (double)schoolLat.Value, (double)schoolLng.Value,
                            (double)r.Lat.Value, (double)r.Lng.Value);
                    }

                    return new
                    {
                        r.AccommodationId,
                        r.Name,
                        r.Address,
                        r.MonthlyPrice,
                        r.AreaM2,
                        r.MaxPeople,
                        r.Description,
                        r.TypeId,
                        r.TypeName,
                        DistanceKm = distance.HasValue ? Math.Round(distance.Value, 1) : (double?)null,
                        Amenities = roomAmenities
                            .Where(a => a.AccommodationId == r.AccommodationId)
                            .Select(a => a.AmenityName)
                            .ToList(),
                        SecurityFeatures = roomSecurity
                            .Where(s => s.AccommodationId == r.AccommodationId)
                            .Select(s => s.SecurityName)
                            .ToList(),
                        // Điểm khớp: số tiện ích + an ninh trùng với yêu cầu
                        MatchScore = (amenityMatchCount.ContainsKey(r.AccommodationId) ? amenityMatchCount[r.AccommodationId] : 0)
                                   + (securityMatchCount.ContainsKey(r.AccommodationId) ? securityMatchCount[r.AccommodationId] : 0)
                    };
                })
                .OrderByDescending(r => r.MatchScore)   // Phòng khớp nhiều nhất lên trước
                .ThenBy(r => r.DistanceKm ?? 999)        // Gần nhất trước
                .ToList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        // Haversine formula to calculate distance between two lat/lng points in km
        private static double HaversineDistance(double lat1, double lng1, double lat2, double lng2)
        {
            const double R = 6371; // Earth's radius in km
            double dLat = ToRadians(lat2 - lat1);
            double dLng = ToRadians(lng2 - lng1);
            double a = Math.Sin(dLat / 2) * Math.Sin(dLat / 2) +
                       Math.Cos(ToRadians(lat1)) * Math.Cos(ToRadians(lat2)) *
                       Math.Sin(dLng / 2) * Math.Sin(dLng / 2);
            double c = 2 * Math.Atan2(Math.Sqrt(a), Math.Sqrt(1 - a));
            return R * c;
        }

        private static double ToRadians(double degrees) => degrees * Math.PI / 180.0;
    }

    public class ChoODto
    {
        public string Name { get; set; } = null!;
        public string? Address { get; set; }
        public int? MonthlyPrice { get; set; }
        public decimal? AreaM2 { get; set; }
        public int? MaxPeople { get; set; }
        public string? Description { get; set; }
        public int? TypeId { get; set; }
    }

    public class FilterRequest
    {
        public string? SchoolName { get; set; }
        public int? MaxPrice { get; set; }
        public List<string>? AccommodationTypes { get; set; }  // ["ký túc xá", "phòng trọ", "căn hộ"]
        public double? MaxDistanceKm { get; set; }      // 0 = không lọc
        public List<string>? Amenities { get; set; }    // ["Wifi miễn phí", "Điều hòa", ...]
        public List<string>? SecurityFeatures { get; set; } // ["Camera giám sát", "Bảo vệ 24/7", ...]
    }
}

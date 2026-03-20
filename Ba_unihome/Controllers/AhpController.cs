using Ba_unihome.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Ba_unihome.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AhpController : ControllerBase
    {
        private readonly UnihomeContext _context;

        public AhpController(UnihomeContext context)
        {
            _context = context;
        }

        // Endpoint tải lịch sử cho Admin Dashboard
        [HttpGet("history")]
        public async Task<IActionResult> GetHistory()
        {
            try
            {
                var historyList = await _context.LichSuAhps
                    .Include(h => h.User)
                    .OrderByDescending(h => h.CreatedAt)
                    .Select(h => new
                    {
                        h.HistoryId,
                        UserId = h.UserId,
                        UserName = h.User != null ? h.User.FullName ?? h.User.Email : "Khách",
                        CreatedAt = h.CreatedAt,
                        TopPriority = h.TopPriority,
                        ConsistencyRatio = h.ConsistencyRatio,
                        WeightPrice = h.WeightPrice,
                        WeightDistance = h.WeightDistance,
                        WeightAmenity = h.WeightAmenity,
                        WeightSecurity = h.WeightSecurity,
                        RoomsData = h.RoomsData, // Chuỗi JSON chứa thông tin phòng và điểm số
                        FiltersData = h.FiltersData, // JSON filters
                        MatricesData = h.MatricesData // JSON matrices
                    })
                    .ToListAsync();
                
                return Ok(historyList);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        // Endpoint tải lịch sử cho một user cụ thể
        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetUserHistory(long userId)
        {
            try
            {
                var historyList = await _context.LichSuAhps
                    .Where(h => h.UserId == userId)
                    .OrderByDescending(h => h.CreatedAt)
                    .Select(h => new
                    {
                        h.HistoryId,
                        CreatedAt = h.CreatedAt,
                        TopPriority = h.TopPriority,
                        ConsistencyRatio = h.ConsistencyRatio,
                        WeightPrice = h.WeightPrice,
                        WeightDistance = h.WeightDistance,
                        WeightAmenity = h.WeightAmenity,
                        WeightSecurity = h.WeightSecurity,
                        RoomsData = h.RoomsData,
                        FiltersData = h.FiltersData,
                        MatricesData = h.MatricesData
                    })
                    .ToListAsync();
                
                return Ok(historyList);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Internal Server Error", Details = ex.Message });
            }
        }

        // Lưu kết quả AHP mới
        [HttpPost("save")]
        public async Task<IActionResult> SaveHistory([FromBody] AhpHistoryRequest request)
        {
            try
            {
                var newHistory = new LichSuAhp
                {
                    UserId = request.UserId,
                    CreatedAt = DateTime.Now,
                    TopPriority = request.TopPriority,
                    ConsistencyRatio = (decimal)request.ConsistencyRatio,
                    WeightPrice = request.WeightPrice,
                    WeightDistance = request.WeightDistance,
                    WeightAmenity = request.WeightAmenity,
                    WeightSecurity = request.WeightSecurity,
                    RoomsData = request.RoomsData ?? "[]",
                    FiltersData = request.FiltersData ?? "{}",
                    MatricesData = request.MatricesData ?? "{}"
                };
                _context.LichSuAhps.Add(newHistory);
                await _context.SaveChangesAsync();
                
                return Ok(new { Message = "Saved AHP history successfully", Id = newHistory.HistoryId });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Error saving AHP history", Details = ex.Message });
            }
        }

        // Endpoint phụ để tự động tạo bảng nếu chưa có (không cần Migration)
        [HttpPost("init-db")]
        public async Task<IActionResult> InitDatabaseTable()
        {
            try
            {
                string createTableSql = @"
                IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='lich_su_ahp' AND xtype='U')
                BEGIN
                    CREATE TABLE lich_su_ahp (
                        history_id BIGINT IDENTITY(1,1) PRIMARY KEY,
                        user_id BIGINT NULL,
                        created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
                        weight_price DECIMAL(10,4) NOT NULL,
                        weight_distance DECIMAL(10,4) NOT NULL,
                        weight_amenity DECIMAL(10,4) NOT NULL,
                        weight_security DECIMAL(10,4) NOT NULL,
                        top_priority NVARCHAR(100) NOT NULL,
                        consistency_ratio DECIMAL(10,4) NOT NULL,
                        rooms_data NVARCHAR(MAX) NOT NULL,
                        filters_data NVARCHAR(MAX) NOT NULL,
                        matrices_data NVARCHAR(MAX) NOT NULL DEFAULT '{{}}',
                        CONSTRAINT FK_lich_su_ahp_user FOREIGN KEY (user_id) REFERENCES nguoi_dung(user_id)
                    );
                END
                ELSE
                BEGIN
                    IF NOT EXISTS (SELECT * FROM sys.columns WHERE Name = N'filters_data' AND Object_ID = Object_ID(N'lich_su_ahp'))
                    BEGIN
                        ALTER TABLE lich_su_ahp ADD filters_data NVARCHAR(MAX) NOT NULL DEFAULT '{{}}';
                    END
                    IF NOT EXISTS (SELECT * FROM sys.columns WHERE Name = N'matrices_data' AND Object_ID = Object_ID(N'lich_su_ahp'))
                    BEGIN
                        ALTER TABLE lich_su_ahp ADD matrices_data NVARCHAR(MAX) NOT NULL DEFAULT '{{}}';
                    END
                END";

                await _context.Database.ExecuteSqlRawAsync(createTableSql);
                return Ok(new { Message = "Table lich_su_ahp created or verified" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Error = "Init DB failed", Details = ex.Message });
            }
        }
    }

    public class AhpHistoryRequest
    {
        public long? UserId { get; set; }
        public decimal WeightPrice { get; set; }
        public decimal WeightDistance { get; set; }
        public decimal WeightAmenity { get; set; }
        public decimal WeightSecurity { get; set; }
        public string TopPriority { get; set; }
        public double ConsistencyRatio { get; set; }
        public string RoomsData { get; set; } // JSON
        public string FiltersData { get; set; } // JSON
        public string MatricesData { get; set; } // JSON
    }
}

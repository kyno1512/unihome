using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Ba_unihome.Models
{
    [Table("lich_su_ahp")]
    public class LichSuAhp
    {
        [Key]
        [Column("history_id")]
        public long HistoryId { get; set; }

        [Column("user_id")]
        public long? UserId { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.Now;

        [Column("weight_price", TypeName = "decimal(10, 4)")]
        public decimal WeightPrice { get; set; }

        [Column("weight_distance", TypeName = "decimal(10, 4)")]
        public decimal WeightDistance { get; set; }

        [Column("weight_amenity", TypeName = "decimal(10, 4)")]
        public decimal WeightAmenity { get; set; }

        [Column("weight_security", TypeName = "decimal(10, 4)")]
        public decimal WeightSecurity { get; set; }

        [Column("top_priority")]
        [MaxLength(50)]
        public string TopPriority { get; set; } = string.Empty;

        [Column("consistency_ratio", TypeName = "decimal(10, 4)")]
        public decimal ConsistencyRatio { get; set; }

        [Column("rooms_data")]
        public string RoomsData { get; set; } = string.Empty; // JSON chuỗi chứa kết quả xếp hạng các phòng

        [Column("filters_data")]
        public string FiltersData { get; set; } = string.Empty; // JSON chuỗi chứa các bộ lọc từ bước 1

        [Column("matrices_data")]
        public string MatricesData { get; set; } = string.Empty; // JSON chuỗi chứa ma trận so sánh từ bước 3 và bước 4

        // Navigation property (nếu có User)
        [ForeignKey("UserId")]
        public virtual NguoiDung? User { get; set; }
    }
}

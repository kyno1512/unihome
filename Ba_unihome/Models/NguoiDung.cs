using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class NguoiDung
{
    public long UserId { get; set; }

    public int? RoleId { get; set; }

    public string Email { get; set; } = null!;

    public string PasswordHash { get; set; } = null!;

    public string? FullName { get; set; }

    public bool? IsActive { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual HoSoNguoiDung? HoSoNguoiDung { get; set; }

    public virtual ICollection<PhienQuyetDinh> PhienQuyetDinhs { get; set; } = new List<PhienQuyetDinh>();

    public virtual Quyen? Role { get; set; }
}

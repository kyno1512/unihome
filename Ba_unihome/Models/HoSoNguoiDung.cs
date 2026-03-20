using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class HoSoNguoiDung
{
    public long UserId { get; set; }

    public int? SchoolId { get; set; }

    public int? DefaultMaxPrice { get; set; }

    public decimal? DefaultMaxDistanceKm { get; set; }

    public virtual TruongHoc? School { get; set; }

    public virtual NguoiDung User { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class TruongHoc
{
    public int SchoolId { get; set; }

    public string SchoolName { get; set; } = null!;

    public string? Address { get; set; }

    public decimal? Lat { get; set; }

    public decimal? Lng { get; set; }

    public virtual ICollection<HoSoNguoiDung> HoSoNguoiDungs { get; set; } = new List<HoSoNguoiDung>();

    public virtual ICollection<PhienQuyetDinh> PhienQuyetDinhs { get; set; } = new List<PhienQuyetDinh>();
}

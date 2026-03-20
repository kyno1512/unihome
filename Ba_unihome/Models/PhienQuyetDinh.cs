using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class PhienQuyetDinh
{
    public long SessionId { get; set; }

    public long? UserId { get; set; }

    public int? SchoolId { get; set; }

    public DateTime? CreatedAt { get; set; }

    public virtual TruongHoc? School { get; set; }

    public virtual NguoiDung? User { get; set; }
}

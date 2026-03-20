using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class PhanHoiNguoiDung
{
    public long FeedbackId { get; set; }

    public long? UserId { get; set; }

    public long? SessionId { get; set; }

    public long? AccommodationId { get; set; }

    public byte? Rating { get; set; }

    public bool? IsChosen { get; set; }

    public string? Comment { get; set; }
}

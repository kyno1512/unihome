using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class DiemAhp
{
    public long SessionId { get; set; }

    public long AccommodationId { get; set; }

    public decimal? AhpScore { get; set; }
}

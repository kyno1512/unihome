using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class UngVienPhien
{
    public long SessionId { get; set; }

    public long AccommodationId { get; set; }

    public decimal? DistanceKm { get; set; }

    public int? PriceUsed { get; set; }
}

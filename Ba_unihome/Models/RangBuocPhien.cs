using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class RangBuocPhien
{
    public long SessionId { get; set; }

    public int? TypeId { get; set; }

    public int? MaxPrice { get; set; }

    public decimal? MaxDistanceKm { get; set; }

    public decimal? MinAreaM2 { get; set; }
}

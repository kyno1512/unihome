using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class XepHangCuoiCung
{
    public long SessionId { get; set; }

    public long AccommodationId { get; set; }

    public decimal? AhpScore { get; set; }

    public decimal? AiScore { get; set; }

    public decimal? Alpha { get; set; }

    public decimal? FinalScore { get; set; }

    public int? RankNo { get; set; }
}

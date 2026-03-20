using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class QuyTacChuanHoaTieuChi
{
    public int CriterionId { get; set; }

    public string Direction { get; set; } = null!;

    public string? Method { get; set; }

    public decimal? MinValue { get; set; }

    public decimal? MaxValue { get; set; }

    public virtual TieuChi Criterion { get; set; } = null!;
}

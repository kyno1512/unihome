using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class TrongSoAhp
{
    public long SessionId { get; set; }

    public int CriterionId { get; set; }

    public decimal? Weight { get; set; }

    public decimal? LambdaMax { get; set; }

    public decimal? Ci { get; set; }

    public decimal? Cr { get; set; }
}

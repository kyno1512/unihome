using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class DuDoanAi
{
    public long SessionId { get; set; }

    public long AccommodationId { get; set; }

    public int ModelVersionId { get; set; }

    public decimal? AiScore { get; set; }
}

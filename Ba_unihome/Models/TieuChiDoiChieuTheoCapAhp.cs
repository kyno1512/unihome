using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class TieuChiDoiChieuTheoCapAhp
{
    public long PairId { get; set; }

    public long? SessionId { get; set; }

    public int? CriterionIId { get; set; }

    public int? CriterionJId { get; set; }

    public decimal? Value { get; set; }
}

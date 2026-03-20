using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class TieuChi
{
    public int CriterionId { get; set; }

    public int? ParentId { get; set; }

    public string? CriterionCode { get; set; }

    public string CriterionName { get; set; } = null!;

    public string? DataType { get; set; }

    public virtual ICollection<TieuChi> InverseParent { get; set; } = new List<TieuChi>();

    public virtual TieuChi? Parent { get; set; }

    public virtual QuyTacChuanHoaTieuChi? QuyTacChuanHoaTieuChi { get; set; }
}

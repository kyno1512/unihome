using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class LoaiHinhNoiO
{
    public int TypeId { get; set; }

    public string? TypeCode { get; set; }

    public string TypeName { get; set; } = null!;

    public virtual ICollection<ChoO> ChoOs { get; set; } = new List<ChoO>();
}

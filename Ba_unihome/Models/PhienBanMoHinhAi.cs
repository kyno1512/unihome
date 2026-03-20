using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class PhienBanMoHinhAi
{
    public int ModelVersionId { get; set; }

    public string? ModelName { get; set; }

    public DateTime? TrainedAt { get; set; }

    public bool? IsActive { get; set; }
}

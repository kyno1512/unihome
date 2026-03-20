using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class ChoO
{
    public long AccommodationId { get; set; }

    public int? TypeId { get; set; }

    public string Name { get; set; } = null!;

    public string? Address { get; set; }

    public decimal? Lat { get; set; }

    public decimal? Lng { get; set; }

    public int? MonthlyPrice { get; set; }

    public decimal? AreaM2 { get; set; }

    public int? MaxPeople { get; set; }

    public string? Description { get; set; }

    public virtual LoaiHinhNoiO? Type { get; set; }
}

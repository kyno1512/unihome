using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class YeuThich
{
    public long UserId { get; set; }

    public long AccommodationId { get; set; }

    public DateTime? CreatedAt { get; set; }
}

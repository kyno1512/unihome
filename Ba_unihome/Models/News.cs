using System;
using System.Collections.Generic;

namespace Ba_unihome.Models;

public partial class News
{
    public int NewsId { get; set; }

    public string Title { get; set; } = null!;

    public string Content { get; set; } = null!;

    public string? ImageUrl { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public bool IsPublished { get; set; }

    public long? AuthorId { get; set; }

    public virtual NguoiDung? Author { get; set; }
}

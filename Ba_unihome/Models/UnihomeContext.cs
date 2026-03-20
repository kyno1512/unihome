using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace Ba_unihome.Models;

public partial class UnihomeContext : DbContext
{
    public UnihomeContext()
    {
    }

    public UnihomeContext(DbContextOptions<UnihomeContext> options)
        : base(options)
    {
    }

    public virtual DbSet<ChoO> ChoOs { get; set; }

    public virtual DbSet<DiemAhp> DiemAhps { get; set; }

    public virtual DbSet<DuDoanAi> DuDoanAis { get; set; }

    public virtual DbSet<HoSoNguoiDung> HoSoNguoiDungs { get; set; }

    public virtual DbSet<LoaiHinhNoiO> LoaiHinhNoiOs { get; set; }

    public virtual DbSet<NguoiDung> NguoiDungs { get; set; }

    public virtual DbSet<PhanHoiNguoiDung> PhanHoiNguoiDungs { get; set; }

    public virtual DbSet<PhienBanMoHinhAi> PhienBanMoHinhAis { get; set; }

    public virtual DbSet<PhienQuyetDinh> PhienQuyetDinhs { get; set; }

    public virtual DbSet<QuyTacChuanHoaTieuChi> QuyTacChuanHoaTieuChis { get; set; }

    public virtual DbSet<Quyen> Quyens { get; set; }

    public virtual DbSet<RangBuocPhien> RangBuocPhiens { get; set; }

    public virtual DbSet<TienNghi> TienNghis { get; set; }

    public virtual DbSet<TienNghiNoiO> TienNghiNoiOs { get; set; }

    public virtual DbSet<TieuChi> TieuChis { get; set; }

    public virtual DbSet<TieuChiDoiChieuTheoCapAhp> TieuChiDoiChieuTheoCapAhps { get; set; }

    public virtual DbSet<TinhNangAnNinh> TinhNangAnNinhs { get; set; }

    public virtual DbSet<TinhNangAnNinhNoiO> TinhNangAnNinhNoiOs { get; set; }

    public virtual DbSet<TrongSoAhp> TrongSoAhps { get; set; }

    public virtual DbSet<TruongHoc> TruongHocs { get; set; }

    public virtual DbSet<UngVienPhien> UngVienPhiens { get; set; }

    public virtual DbSet<XepHangCuoiCung> XepHangCuoiCungs { get; set; }

    public virtual DbSet<YeuThich> YeuThiches { get; set; }

    public virtual DbSet<LichSuAhp> LichSuAhps { get; set; }

    public virtual DbSet<News> News { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Server=DESKTOP-9AKF307\\SQLSERVER;Database=dss;User Id=sa;Password=123456789kyno;TrustServerCertificate=true");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<ChoO>(entity =>
        {
            entity.HasKey(e => e.AccommodationId);

            entity.ToTable("noi_o");

            entity.Property(e => e.AccommodationId)
                .ValueGeneratedNever()
                .HasColumnName("accommodation_id");
            entity.Property(e => e.Address)
                .HasMaxLength(400)
                .HasColumnName("address");
            entity.Property(e => e.AreaM2)
                .HasColumnType("decimal(6, 2)")
                .HasColumnName("area_m2");
            entity.Property(e => e.Description).HasColumnName("description");
            entity.Property(e => e.Lat)
                .HasColumnType("decimal(10, 7)")
                .HasColumnName("lat");
            entity.Property(e => e.Lng)
                .HasColumnType("decimal(10, 7)")
                .HasColumnName("lng");
            entity.Property(e => e.MaxPeople).HasColumnName("max_people");
            entity.Property(e => e.MonthlyPrice).HasColumnName("monthly_price");
            entity.Property(e => e.Name)
                .HasMaxLength(255)
                .HasColumnName("name");
            entity.Property(e => e.TypeId).HasColumnName("type_id");

            entity.HasOne(d => d.Type).WithMany(p => p.ChoOs)
                .HasForeignKey(d => d.TypeId);
        });

        modelBuilder.Entity<DiemAhp>(entity =>
        {
            entity.HasKey(e => new { e.SessionId, e.AccommodationId }).HasName("PK__diem_AHP__29B5D3EE46E19A93");

            entity.ToTable("diem_AHP");

            entity.Property(e => e.SessionId).HasColumnName("session_id");
            entity.Property(e => e.AccommodationId).HasColumnName("accommodation_id");
            entity.Property(e => e.AhpScore)
                .HasColumnType("decimal(18, 8)")
                .HasColumnName("ahp_score");
        });

        modelBuilder.Entity<DuDoanAi>(entity =>
        {
            entity.HasKey(e => new { e.SessionId, e.AccommodationId, e.ModelVersionId }).HasName("PK__du_doan___1262C9FA83A501D4");

            entity.ToTable("du_doan_AI");

            entity.Property(e => e.SessionId).HasColumnName("session_id");
            entity.Property(e => e.AccommodationId).HasColumnName("accommodation_id");
            entity.Property(e => e.ModelVersionId).HasColumnName("model_version_id");
            entity.Property(e => e.AiScore)
                .HasColumnType("decimal(18, 8)")
                .HasColumnName("ai_score");
        });

        modelBuilder.Entity<HoSoNguoiDung>(entity =>
        {
            entity.HasKey(e => e.UserId).HasName("PK__ho_so_ng__B9BE370F37D4A836");

            entity.ToTable("ho_so_nguoi_dung");

            entity.Property(e => e.UserId)
                .ValueGeneratedNever()
                .HasColumnName("user_id");
            entity.Property(e => e.DefaultMaxDistanceKm)
                .HasColumnType("decimal(6, 2)")
                .HasColumnName("default_max_distance_km");
            entity.Property(e => e.DefaultMaxPrice).HasColumnName("default_max_price");
            entity.Property(e => e.SchoolId).HasColumnName("school_id");

            entity.HasOne(d => d.School).WithMany(p => p.HoSoNguoiDungs)
                .HasForeignKey(d => d.SchoolId)
                .HasConstraintName("FK__ho_so_ngu__schoo__4316F928");

            entity.HasOne(d => d.User).WithOne(p => p.HoSoNguoiDung)
                .HasForeignKey<HoSoNguoiDung>(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__ho_so_ngu__user___4222D4EF");
        });

        modelBuilder.Entity<LoaiHinhNoiO>(entity =>
        {
            entity.HasKey(e => e.TypeId).HasName("PK__loai_hin__2C000598A20F779E");

            entity.ToTable("loai_hinh_noi_o");

            entity.HasIndex(e => e.TypeCode, "UQ__loai_hin__2CB4DBF5A0021A6B").IsUnique();

            entity.Property(e => e.TypeId)
                .ValueGeneratedNever()
                .HasColumnName("type_id");
            entity.Property(e => e.TypeCode)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasColumnName("type_code");
            entity.Property(e => e.TypeName)
                .HasMaxLength(100)
                .HasColumnName("type_name");
        });

        modelBuilder.Entity<NguoiDung>(entity =>
        {
            entity.HasKey(e => e.UserId).HasName("PK__nguoi_du__B9BE370F37A1CBB6");

            entity.ToTable("nguoi_dung");

            entity.HasIndex(e => e.Email, "UQ__nguoi_du__AB6E6164D99392B6").IsUnique();

            entity.Property(e => e.UserId).HasColumnName("user_id");
            entity.Property(e => e.CreatedAt)
                .HasDefaultValueSql("(sysdatetime())")
                .HasColumnName("created_at");
            entity.Property(e => e.Email)
                .HasMaxLength(255)
                .IsUnicode(false)
                .HasColumnName("email");
            entity.Property(e => e.FullName)
                .HasMaxLength(150)
                .HasColumnName("full_name");
            entity.Property(e => e.IsActive)
                .HasDefaultValue(true)
                .HasColumnName("is_active");
            entity.Property(e => e.PasswordHash)
                .HasMaxLength(255)
                .IsUnicode(false)
                .HasColumnName("password_hash");
            entity.Property(e => e.RoleId).HasColumnName("role_id");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");

            entity.HasOne(d => d.Role).WithMany(p => p.NguoiDungs)
                .HasForeignKey(d => d.RoleId)
                .HasConstraintName("FK__nguoi_dun__role___3B75D760");
        });

        modelBuilder.Entity<PhanHoiNguoiDung>(entity =>
        {
            entity.HasKey(e => e.FeedbackId).HasName("PK__phan_hoi__7A6B2B8CBD3C6E5D");

            entity.ToTable("phan_hoi_nguoi_dung");

            entity.Property(e => e.FeedbackId)
                .ValueGeneratedNever()
                .HasColumnName("feedback_id");
            entity.Property(e => e.AccommodationId).HasColumnName("accommodation_id");
            entity.Property(e => e.Comment)
                .HasMaxLength(500)
                .HasColumnName("comment");
            entity.Property(e => e.IsChosen).HasColumnName("is_chosen");
            entity.Property(e => e.Rating).HasColumnName("rating");
            entity.Property(e => e.SessionId).HasColumnName("session_id");
            entity.Property(e => e.UserId).HasColumnName("user_id");
        });

        modelBuilder.Entity<PhienBanMoHinhAi>(entity =>
        {
            entity.HasKey(e => e.ModelVersionId).HasName("PK__phien_ba__D71A143A855EB8E3");

            entity.ToTable("phien_ban_mo_hinh_AI");

            entity.Property(e => e.ModelVersionId)
                .ValueGeneratedNever()
                .HasColumnName("model_version_id");
            entity.Property(e => e.IsActive).HasColumnName("is_active");
            entity.Property(e => e.ModelName)
                .HasMaxLength(150)
                .HasColumnName("model_name");
            entity.Property(e => e.TrainedAt).HasColumnName("trained_at");
        });

        modelBuilder.Entity<PhienQuyetDinh>(entity =>
        {
            entity.HasKey(e => e.SessionId).HasName("PK__phien_qu__69B13FDC372B0B15");

            entity.ToTable("phien_quyet_dinh");

            entity.Property(e => e.SessionId)
                .ValueGeneratedNever()
                .HasColumnName("session_id");
            entity.Property(e => e.CreatedAt).HasColumnName("created_at");
            entity.Property(e => e.SchoolId).HasColumnName("school_id");
            entity.Property(e => e.UserId).HasColumnName("user_id");

            entity.HasOne(d => d.School).WithMany(p => p.PhienQuyetDinhs)
                .HasForeignKey(d => d.SchoolId)
                .HasConstraintName("FK__phien_quy__schoo__5CD6CB2B");

            entity.HasOne(d => d.User).WithMany(p => p.PhienQuyetDinhs)
                .HasForeignKey(d => d.UserId)
                .HasConstraintName("FK__phien_quy__user___5BE2A6F2");
        });

        modelBuilder.Entity<QuyTacChuanHoaTieuChi>(entity =>
        {
            entity.HasKey(e => e.CriterionId).HasName("PK__quy_tac___6547AEB581369EF6");

            entity.ToTable("quy_tac_chuan_hoa_tieu_chi");

            entity.Property(e => e.CriterionId)
                .ValueGeneratedNever()
                .HasColumnName("criterion_id");
            entity.Property(e => e.Direction)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasColumnName("direction");
            entity.Property(e => e.MaxValue)
                .HasColumnType("decimal(18, 0)")
                .HasColumnName("max_value");
            entity.Property(e => e.Method)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("method");
            entity.Property(e => e.MinValue)
                .HasColumnType("decimal(18, 0)")
                .HasColumnName("min_value");

            entity.HasOne(d => d.Criterion).WithOne(p => p.QuyTacChuanHoaTieuChi)
                .HasForeignKey<QuyTacChuanHoaTieuChi>(d => d.CriterionId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__quy_tac_c__crite__59063A47");
        });

        modelBuilder.Entity<Quyen>(entity =>
        {
            entity.HasKey(e => e.RoleId).HasName("PK__quyen__760965CC7FD127AD");

            entity.ToTable("quyen");

            entity.HasIndex(e => e.RoleCode, "UQ__quyen__BAE630753D675B92").IsUnique();

            entity.Property(e => e.RoleId).HasColumnName("role_id");
            entity.Property(e => e.RoleCode)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("role_code");
            entity.Property(e => e.RoleName)
                .HasMaxLength(100)
                .HasColumnName("role_name");
        });

        modelBuilder.Entity<RangBuocPhien>(entity =>
        {
            entity.HasKey(e => e.SessionId).HasName("PK__rang_buo__69B13FDC0C76781B");

            entity.ToTable("rang_buoc_phien");

            entity.Property(e => e.SessionId)
                .ValueGeneratedNever()
                .HasColumnName("session_id");
            entity.Property(e => e.MaxDistanceKm)
                .HasColumnType("decimal(18, 0)")
                .HasColumnName("max_distance_km");
            entity.Property(e => e.MaxPrice).HasColumnName("max_price");
            entity.Property(e => e.MinAreaM2)
                .HasColumnType("decimal(18, 0)")
                .HasColumnName("min_area_m2");
            entity.Property(e => e.TypeId).HasColumnName("type_id");
        });

        modelBuilder.Entity<TienNghi>(entity =>
        {
            entity.HasKey(e => e.AmenityId);

            entity.ToTable("tinh_nang_tien_nghi");


            entity.Property(e => e.AmenityId)
                .ValueGeneratedNever()
                .HasColumnName("amenity_id");
            entity.Property(e => e.AmenityName)
                .HasMaxLength(150)
                .HasColumnName("amenity_name");
        });

        modelBuilder.Entity<TienNghiNoiO>(entity =>
        {
            entity.HasKey(e => new { e.AccommodationId, e.AmenityId });

            entity.ToTable("tien_nghi_noi_o");

            entity.Property(e => e.AccommodationId).HasColumnName("accommodation_id");
            entity.Property(e => e.AmenityId).HasColumnName("amenity_id");
        });

        modelBuilder.Entity<TieuChi>(entity =>
        {
            entity.HasKey(e => e.CriterionId).HasName("PK__tieu_chi__6547AEB5EDA093EE");

            entity.ToTable("tieu_chi");

            entity.HasIndex(e => e.CriterionCode, "UQ__tieu_chi__229D2D62BB06B310").IsUnique();

            entity.Property(e => e.CriterionId)
                .ValueGeneratedNever()
                .HasColumnName("criterion_id");
            entity.Property(e => e.CriterionCode)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("criterion_code");
            entity.Property(e => e.CriterionName)
                .HasMaxLength(200)
                .HasColumnName("criterion_name");
            entity.Property(e => e.DataType)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("data_type");
            entity.Property(e => e.ParentId).HasColumnName("parent_id");

            entity.HasOne(d => d.Parent).WithMany(p => p.InverseParent)
                .HasForeignKey(d => d.ParentId)
                .HasConstraintName("FK__tieu_chi__parent__5629CD9C");
        });

        modelBuilder.Entity<TieuChiDoiChieuTheoCapAhp>(entity =>
        {
            entity.HasKey(e => e.PairId).HasName("PK__tieu_chi__97BA35D9B65BCAEA");

            entity.ToTable("tieu_chi_doi_chieu_theo_cap_AHP");

            entity.Property(e => e.PairId)
                .ValueGeneratedNever()
                .HasColumnName("pair_id");
            entity.Property(e => e.CriterionIId).HasColumnName("criterion_i_id");
            entity.Property(e => e.CriterionJId).HasColumnName("criterion_j_id");
            entity.Property(e => e.SessionId).HasColumnName("session_id");
            entity.Property(e => e.Value)
                .HasColumnType("decimal(10, 4)")
                .HasColumnName("value");
        });

        modelBuilder.Entity<TinhNangAnNinh>(entity =>
        {
            entity.HasKey(e => e.SecurityId);

            entity.ToTable("tinh_nang_an_ninh");


            entity.Property(e => e.SecurityId)
                .ValueGeneratedNever()
                .HasColumnName("security_id");
            entity.Property(e => e.SecurityName)
                .HasMaxLength(150)
                .HasColumnName("security_name");
        });

        modelBuilder.Entity<TinhNangAnNinhNoiO>(entity =>
        {
            entity.HasKey(e => new { e.AccommodationId, e.SecurityId });

            entity.ToTable("tinh_nang_an_ninh_noi_o");

            entity.Property(e => e.AccommodationId).HasColumnName("accommodation_id");
            entity.Property(e => e.SecurityId).HasColumnName("security_id");
        });

        modelBuilder.Entity<TrongSoAhp>(entity =>
        {
            entity.HasKey(e => new { e.SessionId, e.CriterionId }).HasName("PK__trong_so__2FE54537FA73836E");

            entity.ToTable("trong_so_AHP");

            entity.Property(e => e.SessionId).HasColumnName("session_id");
            entity.Property(e => e.CriterionId).HasColumnName("criterion_id");
            entity.Property(e => e.Ci)
                .HasColumnType("decimal(18, 0)")
                .HasColumnName("ci");
            entity.Property(e => e.Cr)
                .HasColumnType("decimal(18, 0)")
                .HasColumnName("cr");
            entity.Property(e => e.LambdaMax)
                .HasColumnType("decimal(18, 0)")
                .HasColumnName("lambda_max");
            entity.Property(e => e.Weight)
                .HasColumnType("decimal(12, 8)")
                .HasColumnName("weight");
        });

        modelBuilder.Entity<TruongHoc>(entity =>
        {
            entity.HasKey(e => e.SchoolId).HasName("PK__truong_h__27CA6CF4347FF635");

            entity.ToTable("truong_hoc");

            entity.Property(e => e.SchoolId)
                .ValueGeneratedNever()
                .HasColumnName("school_id");
            entity.Property(e => e.Address)
                .HasMaxLength(400)
                .HasColumnName("address");
            entity.Property(e => e.Lat)
                .HasColumnType("decimal(10, 7)")
                .HasColumnName("lat");
            entity.Property(e => e.Lng)
                .HasColumnType("decimal(10, 7)")
                .HasColumnName("lng");
            entity.Property(e => e.SchoolName)
                .HasMaxLength(255)
                .HasColumnName("school_name");
        });

        modelBuilder.Entity<UngVienPhien>(entity =>
        {
            entity.HasKey(e => new { e.SessionId, e.AccommodationId }).HasName("PK__ung_vien__29B5D3EE16E22DC0");

            entity.ToTable("ung_vien_phien");

            entity.Property(e => e.SessionId).HasColumnName("session_id");
            entity.Property(e => e.AccommodationId).HasColumnName("accommodation_id");
            entity.Property(e => e.DistanceKm)
                .HasColumnType("decimal(18, 0)")
                .HasColumnName("distance_km");
            entity.Property(e => e.PriceUsed).HasColumnName("price_used");
        });

        modelBuilder.Entity<XepHangCuoiCung>(entity =>
        {
            entity.HasKey(e => new { e.SessionId, e.AccommodationId }).HasName("PK__xep_hang__29B5D3EEAE01D269");

            entity.ToTable("xep_hang_cuoi_cung");

            entity.Property(e => e.SessionId).HasColumnName("session_id");
            entity.Property(e => e.AccommodationId).HasColumnName("accommodation_id");
            entity.Property(e => e.AhpScore)
                .HasColumnType("decimal(18, 0)")
                .HasColumnName("ahp_score");
            entity.Property(e => e.AiScore)
                .HasColumnType("decimal(18, 0)")
                .HasColumnName("ai_score");
            entity.Property(e => e.Alpha)
                .HasColumnType("decimal(6, 4)")
                .HasColumnName("alpha");
            entity.Property(e => e.FinalScore)
                .HasColumnType("decimal(18, 0)")
                .HasColumnName("final_score");
            entity.Property(e => e.RankNo).HasColumnName("rank_no");
        });

        modelBuilder.Entity<YeuThich>(entity =>
        {
            entity.HasKey(e => new { e.UserId, e.AccommodationId }).HasName("PK__yeu_thic__F9BADB3D3DE57D48");

            entity.ToTable("yeu_thich");

            entity.Property(e => e.UserId).HasColumnName("user_id");
            entity.Property(e => e.AccommodationId).HasColumnName("accommodation_id");
            entity.Property(e => e.CreatedAt).HasColumnName("created_at");
        });

        modelBuilder.Entity<News>(entity =>
        {
            entity.HasKey(e => e.NewsId).HasName("PK_tin_tuc");

            entity.ToTable("tin_tuc");

            entity.Property(e => e.NewsId).HasColumnName("news_id");
            entity.Property(e => e.Title)
                .HasMaxLength(500)
                .HasColumnName("title");
            entity.Property(e => e.Content).HasColumnName("content");
            entity.Property(e => e.ImageUrl)
                .HasMaxLength(1000)
                .HasColumnName("image_url");
            entity.Property(e => e.CreatedAt)
                .HasDefaultValueSql("(sysdatetime())")
                .HasColumnName("created_at");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
            entity.Property(e => e.IsPublished)
                .HasDefaultValue(true)
                .HasColumnName("is_published");
            entity.Property(e => e.AuthorId).HasColumnName("author_id");

            entity.HasOne(d => d.Author).WithMany()
                .HasForeignKey(d => d.AuthorId)
                .HasConstraintName("FK_tin_tuc_nguoi_dung");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}

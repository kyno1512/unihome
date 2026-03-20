USE [dss];
GO

IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[tin_tuc]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[tin_tuc](
        [news_id] [int] IDENTITY(1,1) NOT NULL,
        [title] [nvarchar](500) NOT NULL,
        [content] [nvarchar](max) NOT NULL,
        [image_url] [nvarchar](1000) NULL,
        [created_at] [datetime2](7) NOT NULL DEFAULT (sysdatetime()),
        [updated_at] [datetime2](7) NULL,
        [is_published] [bit] NOT NULL DEFAULT (1),
        [author_id] [bigint] NULL,
        CONSTRAINT [PK_tin_tuc] PRIMARY KEY CLUSTERED ([news_id] ASC)
    );

    ALTER TABLE [dbo].[tin_tuc]  WITH CHECK ADD  CONSTRAINT [FK_tin_tuc_nguoi_dung] FOREIGN KEY([author_id])
    REFERENCES [dbo].[nguoi_dung] ([user_id]);

    ALTER TABLE [dbo].[tin_tuc] CHECK CONSTRAINT [FK_tin_tuc_nguoi_dung];
END
GO

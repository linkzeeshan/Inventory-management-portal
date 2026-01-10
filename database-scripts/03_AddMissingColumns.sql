-- =============================================
-- Add Missing Department Column to AspNetUsers
-- =============================================

USE InventoryManagement;
GO

-- Add Department column if it doesn't exist
IF NOT EXISTS (SELECT * FROM sys.columns 
               WHERE object_id = OBJECT_ID(N'[dbo].[AspNetUsers]') 
               AND name = 'Department')
BEGIN
    ALTER TABLE [dbo].[AspNetUsers]
    ADD [Department] NVARCHAR(256) NULL;
    
    PRINT 'Department column added successfully to AspNetUsers table';
END
ELSE
BEGIN
    PRINT 'Department column already exists in AspNetUsers table';
END
GO

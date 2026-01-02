-- Inventory Management Portal - Database Schema
-- SQL Server 2019+
-- Clean Architecture Implementation

USE master;
GO

-- Create database if not exists
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'InventoryManagement')
BEGIN
    CREATE DATABASE InventoryManagement;
END
GO

USE InventoryManagement;
GO

-- Drop existing tables (for clean setup)
IF OBJECT_ID('AuditLogs', 'U') IS NOT NULL DROP TABLE AuditLogs;
IF OBJECT_ID('StockMovements', 'U') IS NOT NULL DROP TABLE StockMovements;
IF OBJECT_ID('InvoiceCharges', 'U') IS NOT NULL DROP TABLE InvoiceCharges;
IF OBJECT_ID('InvoiceItems', 'U') IS NOT NULL DROP TABLE InvoiceItems;
IF OBJECT_ID('Invoices', 'U') IS NOT NULL DROP TABLE Invoices;
IF OBJECT_ID('DeliveryOrders', 'U') IS NOT NULL DROP TABLE DeliveryOrders;
IF OBJECT_ID('StockLots', 'U') IS NOT NULL DROP TABLE StockLots;
IF OBJECT_ID('Bookings', 'U') IS NOT NULL DROP TABLE Bookings;
IF OBJECT_ID('Users', 'U') IS NOT NULL DROP TABLE Users;
IF OBJECT_ID('PackingTypes', 'U') IS NOT NULL DROP TABLE PackingTypes;
IF OBJECT_ID('Brokers', 'U') IS NOT NULL DROP TABLE Brokers;
IF OBJECT_ID('Items', 'U') IS NOT NULL DROP TABLE Items;
IF OBJECT_ID('Godowns', 'U') IS NOT NULL DROP TABLE Godowns;
IF OBJECT_ID('Banks', 'U') IS NOT NULL DROP TABLE Banks;
IF OBJECT_ID('Agents', 'U') IS NOT NULL DROP TABLE Agents;
IF OBJECT_ID('Parties', 'U') IS NOT NULL DROP TABLE Parties;
IF OBJECT_ID('Countries', 'U') IS NOT NULL DROP TABLE Countries;
IF OBJECT_ID('ShippingLines', 'U') IS NOT NULL DROP TABLE ShippingLines;
IF OBJECT_ID('Companies', 'U') IS NOT NULL DROP TABLE Companies;
GO

-- Users Table
CREATE TABLE Users (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Username NVARCHAR(100) NOT NULL,
    Email NVARCHAR(255) NOT NULL,
    PasswordHash NVARCHAR(500) NOT NULL,
    FullName NVARCHAR(200),
    Role NVARCHAR(50) NOT NULL,
    Department NVARCHAR(100),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT,
    UpdatedBy INT,
    IsDeleted BIT DEFAULT 0,
    CONSTRAINT UQ_Users_Username UNIQUE (Username) WHERE IsDeleted = 0,
    CONSTRAINT UQ_Users_Email UNIQUE (Email) WHERE IsDeleted = 0
);
GO

-- Master Data Tables
CREATE TABLE Companies (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL,
    Code NVARCHAR(50),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT,
    UpdatedBy INT,
    IsDeleted BIT DEFAULT 0
);
GO

CREATE TABLE ShippingLines (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL,
    Code NVARCHAR(50),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT,
    UpdatedBy INT,
    IsDeleted BIT DEFAULT 0
);
GO

CREATE TABLE Countries (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    Code NVARCHAR(10),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT,
    UpdatedBy INT,
    IsDeleted BIT DEFAULT 0
);
GO

CREATE TABLE Parties (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL,
    Code NVARCHAR(50),
    ContactPerson NVARCHAR(200),
    Phone NVARCHAR(50),
    Email NVARCHAR(255),
    Address NVARCHAR(500),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT,
    UpdatedBy INT,
    IsDeleted BIT DEFAULT 0
);
GO

CREATE TABLE Agents (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL,
    Code NVARCHAR(50),
    ContactPerson NVARCHAR(200),
    Phone NVARCHAR(50),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT,
    UpdatedBy INT,
    IsDeleted BIT DEFAULT 0
);
GO

CREATE TABLE Banks (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL,
    Code NVARCHAR(50),
    Branch NVARCHAR(200),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT,
    UpdatedBy INT,
    IsDeleted BIT DEFAULT 0
);
GO

CREATE TABLE Godowns (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL,
    Code NVARCHAR(50),
    Location NVARCHAR(300),
    Capacity DECIMAL(18,2),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT,
    UpdatedBy INT,
    IsDeleted BIT DEFAULT 0
);
GO

CREATE TABLE Items (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL,
    Code NVARCHAR(50),
    Description NVARCHAR(500),
    Unit NVARCHAR(50),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT,
    UpdatedBy INT,
    IsDeleted BIT DEFAULT 0
);
GO

CREATE TABLE Brokers (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(200) NOT NULL,
    Code NVARCHAR(50),
    Phone NVARCHAR(50),
    CommissionRate DECIMAL(5,2),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT,
    UpdatedBy INT,
    IsDeleted BIT DEFAULT 0
);
GO

CREATE TABLE PackingTypes (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    Description NVARCHAR(300),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT,
    UpdatedBy INT,
    IsDeleted BIT DEFAULT 0
);
GO

-- Bookings Table
CREATE TABLE Bookings (
    Id INT PRIMARY KEY IDENTITY(1,1),
    DocumentNumber NVARCHAR(50) NOT NULL,
    CompanyId INT NOT NULL FOREIGN KEY REFERENCES Companies(Id),
    ShippingLineId INT FOREIGN KEY REFERENCES ShippingLines(Id),
    BLNumber NVARCHAR(100),
    InvoiceNumber NVARCHAR(100),
    BookingDate DATE,
    ShipmentDate DATE,
    ArrivalDate DATE,
    CountryId INT FOREIGN KEY REFERENCES Countries(Id),
    PartyId INT NOT NULL FOREIGN KEY REFERENCES Parties(Id),
    BookingFor NVARCHAR(200),
    ContainerNumber NVARCHAR(100),
    AgentId INT FOREIGN KEY REFERENCES Agents(Id),
    NumberOfContainers INT,
    Weight DECIMAL(18,2),
    Price DECIMAL(18,2),
    TotalAmount DECIMAL(18,2),
    Commission DECIMAL(18,2),
    DocWeight DECIMAL(18,2),
    DocPerTonAmount DECIMAL(18,2),
    DocTotalAmount DECIMAL(18,2),
    AdvanceAmount DECIMAL(18,2),
    AdvancePaid DECIMAL(18,2),
    RemainingAdvance DECIMAL(18,2),
    BankId INT FOREIGN KEY REFERENCES Banks(Id),
    DetentionFreeDays INT,
    FreeTimeTo DATE,
    Status NVARCHAR(50) NOT NULL DEFAULT 'TTPayable',
    Comments NVARCHAR(MAX),
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT FOREIGN KEY REFERENCES Users(Id),
    UpdatedBy INT FOREIGN KEY REFERENCES Users(Id),
    IsDeleted BIT DEFAULT 0,
    CONSTRAINT UQ_Bookings_DocumentNumber UNIQUE (DocumentNumber) WHERE IsDeleted = 0
);
GO

-- Stock Lots Table
CREATE TABLE StockLots (
    Id INT PRIMARY KEY IDENTITY(1,1),
    LotNumber NVARCHAR(50) NOT NULL,
    BookingId INT FOREIGN KEY REFERENCES Bookings(Id),
    EntryDate DATE NOT NULL,
    GodownId INT NOT NULL FOREIGN KEY REFERENCES Godowns(Id),
    ItemId INT NOT NULL FOREIGN KEY REFERENCES Items(Id),
    ItemDescription NVARCHAR(500),
    InitialBalance DECIMAL(18,2) NOT NULL,
    InitialWeight DECIMAL(18,2),
    Packing NVARCHAR(50),
    PackingType INT,
    Rate DECIMAL(18,2),
    RateCount INT,
    RatePerKG DECIMAL(18,2),
    TotalAmount DECIMAL(18,2),
    Comments NVARCHAR(MAX),
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT FOREIGN KEY REFERENCES Users(Id),
    UpdatedBy INT FOREIGN KEY REFERENCES Users(Id),
    IsDeleted BIT DEFAULT 0,
    CONSTRAINT UQ_StockLots_LotNumber UNIQUE (LotNumber) WHERE IsDeleted = 0
);
GO

-- Delivery Orders Table
CREATE TABLE DeliveryOrders (
    Id INT PRIMARY KEY IDENTITY(1,1),
    DONumber NVARCHAR(50) NOT NULL,
    DODate DATE NOT NULL,
    ValidityDays INT DEFAULT 5,
    ExpiryDate DATE NOT NULL,
    BuyerId INT NOT NULL FOREIGN KEY REFERENCES Parties(Id),
    ItemId INT NOT NULL FOREIGN KEY REFERENCES Items(Id),
    StockLotId INT NOT NULL FOREIGN KEY REFERENCES StockLots(Id),
    Quantity DECIMAL(18,2) NOT NULL,
    BrokerId INT FOREIGN KEY REFERENCES Brokers(Id),
    GodownId INT NOT NULL FOREIGN KEY REFERENCES Godowns(Id),
    WeightOption NVARCHAR(50),
    Status NVARCHAR(50) DEFAULT 'Active',
    Comments NVARCHAR(MAX),
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT FOREIGN KEY REFERENCES Users(Id),
    UpdatedBy INT FOREIGN KEY REFERENCES Users(Id),
    IsDeleted BIT DEFAULT 0,
    CONSTRAINT UQ_DeliveryOrders_DONumber UNIQUE (DONumber) WHERE IsDeleted = 0
);
GO

-- Invoices Table
CREATE TABLE Invoices (
    Id INT PRIMARY KEY IDENTITY(1,1),
    InvoiceNumber NVARCHAR(50) NOT NULL,
    InvoiceDate DATE NOT NULL,
    CustomerId INT NOT NULL FOREIGN KEY REFERENCES Parties(Id),
    DueDate DATE,
    SubTotal DECIMAL(18,2) DEFAULT 0,
    TaxAmount DECIMAL(18,2) DEFAULT 0,
    TotalAmount DECIMAL(18,2) NOT NULL,
    PaymentStatus NVARCHAR(50) DEFAULT 'Unpaid',
    PaidAmount DECIMAL(18,2) DEFAULT 0,
    PaymentDate DATE,
    Comments NVARCHAR(MAX),
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    UpdatedAt DATETIME2,
    CreatedBy INT FOREIGN KEY REFERENCES Users(Id),
    UpdatedBy INT FOREIGN KEY REFERENCES Users(Id),
    IsDeleted BIT DEFAULT 0,
    CONSTRAINT UQ_Invoices_InvoiceNumber UNIQUE (InvoiceNumber) WHERE IsDeleted = 0
);
GO

-- Invoice Items Table
CREATE TABLE InvoiceItems (
    Id INT PRIMARY KEY IDENTITY(1,1),
    InvoiceId INT NOT NULL FOREIGN KEY REFERENCES Invoices(Id) ON DELETE CASCADE,
    DeliveryOrderId INT FOREIGN KEY REFERENCES DeliveryOrders(Id),
    ItemId INT NOT NULL FOREIGN KEY REFERENCES Items(Id),
    Description NVARCHAR(500),
    Quantity DECIMAL(18,2) NOT NULL,
    RatePerUnit DECIMAL(18,2) NOT NULL,
    Amount DECIMAL(18,2) NOT NULL,
    CreatedAt DATETIME2 DEFAULT GETDATE()
);
GO

-- Invoice Charges Table
CREATE TABLE InvoiceCharges (
    Id INT PRIMARY KEY IDENTITY(1,1),
    InvoiceId INT NOT NULL FOREIGN KEY REFERENCES Invoices(Id) ON DELETE CASCADE,
    ChargeType NVARCHAR(100) NOT NULL,
    Amount DECIMAL(18,2) NOT NULL,
    Description NVARCHAR(300),
    CreatedAt DATETIME2 DEFAULT GETDATE()
);
GO

-- Stock Movements Table
CREATE TABLE StockMovements (
    Id INT PRIMARY KEY IDENTITY(1,1),
    StockLotId INT NOT NULL FOREIGN KEY REFERENCES StockLots(Id),
    MovementType NVARCHAR(50) NOT NULL,
    ReferenceType NVARCHAR(50),
    ReferenceId INT,
    Quantity DECIMAL(18,2) NOT NULL,
    BalanceAfter DECIMAL(18,2) NOT NULL,
    Remarks NVARCHAR(500),
    CreatedAt DATETIME2 DEFAULT GETDATE(),
    CreatedBy INT FOREIGN KEY REFERENCES Users(Id)
);
GO

-- Audit Logs Table
CREATE TABLE AuditLogs (
    Id INT PRIMARY KEY IDENTITY(1,1),
    EntityType NVARCHAR(100) NOT NULL,
    EntityId INT NOT NULL,
    Action NVARCHAR(50) NOT NULL,
    FieldName NVARCHAR(100),
    OldValue NVARCHAR(MAX),
    NewValue NVARCHAR(MAX),
    ChangedAt DATETIME2 DEFAULT GETDATE(),
    ChangedBy INT FOREIGN KEY REFERENCES Users(Id),
    IPAddress NVARCHAR(50),
    UserAgent NVARCHAR(500)
);
GO

-- Create Indexes
CREATE INDEX IX_Bookings_Status ON Bookings(Status) WHERE IsDeleted = 0;
CREATE INDEX IX_Bookings_Company ON Bookings(CompanyId) WHERE IsDeleted = 0;
CREATE INDEX IX_Bookings_Party ON Bookings(PartyId) WHERE IsDeleted = 0;

CREATE INDEX IX_StockLots_Godown ON StockLots(GodownId) WHERE IsDeleted = 0;
CREATE INDEX IX_StockLots_Item ON StockLots(ItemId) WHERE IsDeleted = 0;

CREATE INDEX IX_DeliveryOrders_StockLot ON DeliveryOrders(StockLotId) WHERE IsDeleted = 0;
CREATE INDEX IX_DeliveryOrders_Status ON DeliveryOrders(Status) WHERE IsDeleted = 0;
CREATE INDEX IX_DeliveryOrders_ExpiryDate ON DeliveryOrders(ExpiryDate) WHERE IsDeleted = 0;

CREATE INDEX IX_Invoices_Customer ON Invoices(CustomerId) WHERE IsDeleted = 0;
CREATE INDEX IX_Invoices_PaymentStatus ON Invoices(PaymentStatus) WHERE IsDeleted = 0;

CREATE INDEX IX_AuditLogs_Entity ON AuditLogs(EntityType, EntityId);
CREATE INDEX IX_AuditLogs_ChangedAt ON AuditLogs(ChangedAt DESC);
GO

PRINT 'Database schema created successfully!';
GO

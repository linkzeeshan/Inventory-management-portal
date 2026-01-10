namespace InventoryManagement.Application.DTOs.Stock;

public class StockLotDto
{
    public int Id { get; set; }
    public string LotNumber { get; set; } = string.Empty;
    public int? BookingId { get; set; }
    public string? BookingDocumentNumber { get; set; }
    public DateTime EntryDate { get; set; }
    public int GodownId { get; set; }
    public string? GodownName { get; set; }
    public int ItemId { get; set; }
    public string? ItemName { get; set; }
    public string? ItemDescription { get; set; }
    public decimal InitialBalance { get; set; }
    public decimal? InitialWeight { get; set; }
    public decimal QuantitySold { get; set; }
    public decimal InHandQuantity { get; set; }
    public string? Packing { get; set; }
    public int? PackingType { get; set; }
    public decimal? Rate { get; set; }
    public int? RateCount { get; set; }
    public decimal? RatePerKG { get; set; }
    public decimal? TotalAmount { get; set; }
    public string? Comments { get; set; }
    public DateTime CreatedAt { get; set; }
}

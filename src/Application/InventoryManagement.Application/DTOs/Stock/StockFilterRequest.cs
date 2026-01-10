namespace InventoryManagement.Application.DTOs.Stock;

public class StockFilterRequest
{
    public int? GodownId { get; set; }
    public int? ItemId { get; set; }
    public bool? InHandOnly { get; set; }
    public string? SearchTerm { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 20;
    public string? SortBy { get; set; }
    public bool SortDescending { get; set; } = true;
}

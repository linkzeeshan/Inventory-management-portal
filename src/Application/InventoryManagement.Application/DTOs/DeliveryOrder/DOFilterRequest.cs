namespace InventoryManagement.Application.DTOs.DeliveryOrder;

public class DOFilterRequest
{
    public int? BuyerId { get; set; }
    public int? StockLotId { get; set; }
    public string? Status { get; set; }
    public bool? ExpiringOnly { get; set; }
    public DateTime? DODateFrom { get; set; }
    public DateTime? DODateTo { get; set; }
    public string? SearchTerm { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 20;
    public string? SortBy { get; set; }
    public bool SortDescending { get; set; } = true;
}

namespace InventoryManagement.Application.DTOs.DeliveryOrder;

public class DeliveryOrderDto
{
    public int Id { get; set; }
    public string DONumber { get; set; } = string.Empty;
    public DateTime DODate { get; set; }
    public int ValidityDays { get; set; }
    public DateTime ExpiryDate { get; set; }
    public int BuyerId { get; set; }
    public string? BuyerName { get; set; }
    public int ItemId { get; set; }
    public string? ItemName { get; set; }
    public int StockLotId { get; set; }
    public string? LotNumber { get; set; }
    public decimal Quantity { get; set; }
    public int? BrokerId { get; set; }
    public string? BrokerName { get; set; }
    public int GodownId { get; set; }
    public string? GodownName { get; set; }
    public string? WeightOption { get; set; }
    public string Status { get; set; } = string.Empty;
    public string? Comments { get; set; }
    public DateTime CreatedAt { get; set; }
}

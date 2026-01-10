namespace InventoryManagement.Application.DTOs.DeliveryOrder;

public class CreateDORequest
{
    public DateTime DODate { get; set; }
    public int ValidityDays { get; set; } = 5;
    public int BuyerId { get; set; }
    public int ItemId { get; set; }
    public int StockLotId { get; set; }
    public decimal Quantity { get; set; }
    public int? BrokerId { get; set; }
    public int GodownId { get; set; }
    public string? WeightOption { get; set; }
    public string? Comments { get; set; }
}

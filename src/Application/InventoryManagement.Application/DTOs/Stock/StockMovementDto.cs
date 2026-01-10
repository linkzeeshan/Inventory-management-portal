namespace InventoryManagement.Application.DTOs.Stock;

public class StockMovementDto
{
    public int Id { get; set; }
    public int StockLotId { get; set; }
    public string MovementType { get; set; } = string.Empty;
    public string? ReferenceType { get; set; }
    public int? ReferenceId { get; set; }
    public decimal Quantity { get; set; }
    public decimal BalanceAfter { get; set; }
    public string? Remarks { get; set; }
    public DateTime CreatedAt { get; set; }
    public string? CreatedByName { get; set; }
}

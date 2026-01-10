using InventoryManagement.Domain.Enums;

namespace InventoryManagement.Domain.Entities;

public class StockMovement : BaseEntity
{
    public int StockLotId { get; set; }
    public MovementType MovementType { get; set; }
    public string? ReferenceType { get; set; } // DeliveryOrder, Manual
    public int? ReferenceId { get; set; }
    public decimal Quantity { get; set; } // Negative for deductions
    public decimal BalanceAfter { get; set; }
    public string? Remarks { get; set; }

    // Navigation properties
    public virtual StockLot? StockLot { get; set; }
    public virtual ApplicationUser? Creator { get; set; }
}

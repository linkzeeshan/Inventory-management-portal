using InventoryManagement.Domain.Entities.MasterData;

namespace InventoryManagement.Domain.Entities;

public class InvoiceItem : BaseEntity
{
    public int InvoiceId { get; set; }
    public int? DeliveryOrderId { get; set; }
    public int ItemId { get; set; }
    public string? Description { get; set; }
    public decimal Quantity { get; set; }
    public decimal RatePerUnit { get; set; }
    public decimal Amount { get; set; }

    // Navigation properties
    public virtual Invoice? Invoice { get; set; }
    public virtual DeliveryOrder? DeliveryOrder { get; set; }
    public virtual Item? Item { get; set; }
}

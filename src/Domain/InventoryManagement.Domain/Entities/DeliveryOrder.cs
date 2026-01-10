using InventoryManagement.Domain.Enums;
using InventoryManagement.Domain.Entities.MasterData;

namespace InventoryManagement.Domain.Entities;

public class DeliveryOrder : BaseEntity
{
    public string DONumber { get; set; } = string.Empty;
    public DateTime DODate { get; set; }
    public int ValidityDays { get; set; } = 5;
    public DateTime ExpiryDate { get; set; }
    public int BuyerId { get; set; }
    public int ItemId { get; set; }
    public int StockLotId { get; set; }
    public decimal Quantity { get; set; }
    public int? BrokerId { get; set; }
    public int GodownId { get; set; }
    public WeightOption? WeightOption { get; set; }
    public DOStatus Status { get; set; } = DOStatus.Active;
    public string? Comments { get; set; }

    // Navigation properties
    public virtual Party? Buyer { get; set; }
    public virtual Item? Item { get; set; }
    public virtual StockLot? StockLot { get; set; }
    public virtual Broker? Broker { get; set; }
    public virtual Godown? Godown { get; set; }
    public virtual ICollection<InvoiceItem> InvoiceItems { get; set; } = new List<InvoiceItem>();
}

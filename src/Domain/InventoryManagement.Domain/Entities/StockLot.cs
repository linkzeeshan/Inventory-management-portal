using InventoryManagement.Domain.Entities.MasterData;

namespace InventoryManagement.Domain.Entities;

public class StockLot : BaseEntity
{
    public string LotNumber { get; set; } = string.Empty;
    public int? BookingId { get; set; }
    public DateTime EntryDate { get; set; }
    public int GodownId { get; set; }
    public int ItemId { get; set; }
    public string? ItemDescription { get; set; }
    public decimal InitialBalance { get; set; }
    public decimal? InitialWeight { get; set; }
    public string? Packing { get; set; } // CTN, Bag
    public int? PackingType { get; set; }
    public decimal? Rate { get; set; }
    public int? RateCount { get; set; }
    public decimal? RatePerKG { get; set; }
    public decimal? TotalAmount { get; set; }
    public string? Comments { get; set; }

    // Navigation properties
    public virtual Booking? Booking { get; set; }
    public virtual Godown? Godown { get; set; }
    public virtual Item? Item { get; set; }
    public virtual ICollection<DeliveryOrder> DeliveryOrders { get; set; } = new List<DeliveryOrder>();
    public virtual ICollection<StockMovement> StockMovements { get; set; } = new List<StockMovement>();
}

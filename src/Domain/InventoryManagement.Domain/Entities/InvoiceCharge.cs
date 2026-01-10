namespace InventoryManagement.Domain.Entities;

public class InvoiceCharge : BaseEntity
{
    public int InvoiceId { get; set; }
    public string ChargeType { get; set; } = string.Empty; // Weight, Tulai, Plastic, Bardana, Cartage
    public decimal Amount { get; set; }
    public string? Description { get; set; }

    // Navigation properties
    public virtual Invoice? Invoice { get; set; }
}

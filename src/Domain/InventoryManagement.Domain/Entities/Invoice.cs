using InventoryManagement.Domain.Enums;
using InventoryManagement.Domain.Entities.MasterData;

namespace InventoryManagement.Domain.Entities;

public class Invoice : BaseEntity
{
    public string InvoiceNumber { get; set; } = string.Empty;
    public DateTime InvoiceDate { get; set; }
    public int CustomerId { get; set; }
    public DateTime? DueDate { get; set; }
    public decimal SubTotal { get; set; }
    public decimal TaxAmount { get; set; }
    public decimal TotalAmount { get; set; }
    public PaymentStatus PaymentStatus { get; set; } = PaymentStatus.Unpaid;
    public decimal PaidAmount { get; set; }
    public DateTime? PaymentDate { get; set; }
    public string? Comments { get; set; }

    // Navigation properties
    public virtual Party? Customer { get; set; }
    public virtual ICollection<InvoiceItem> InvoiceItems { get; set; } = new List<InvoiceItem>();
    public virtual ICollection<InvoiceCharge> InvoiceCharges { get; set; } = new List<InvoiceCharge>();
}

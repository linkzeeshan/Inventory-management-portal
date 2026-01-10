namespace InventoryManagement.Application.DTOs.Invoice;

public class InvoiceDto
{
    public int Id { get; set; }
    public string InvoiceNumber { get; set; } = string.Empty;
    public DateTime InvoiceDate { get; set; }
    public int CustomerId { get; set; }
    public string? CustomerName { get; set; }
    public DateTime? DueDate { get; set; }
    public decimal SubTotal { get; set; }
    public decimal TaxAmount { get; set; }
    public decimal TotalAmount { get; set; }
    public string PaymentStatus { get; set; } = string.Empty;
    public decimal PaidAmount { get; set; }
    public DateTime? PaymentDate { get; set; }
    public string? Comments { get; set; }
    public List<InvoiceItemDto> Items { get; set; } = new();
    public List<InvoiceChargeDto> Charges { get; set; } = new();
    public DateTime CreatedAt { get; set; }
}

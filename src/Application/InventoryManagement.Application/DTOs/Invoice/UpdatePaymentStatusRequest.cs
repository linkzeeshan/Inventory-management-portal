namespace InventoryManagement.Application.DTOs.Invoice;

public class UpdatePaymentStatusRequest
{
    public int InvoiceId { get; set; }
    public string PaymentStatus { get; set; } = string.Empty;
    public decimal? PaidAmount { get; set; }
    public DateTime? PaymentDate { get; set; }
}

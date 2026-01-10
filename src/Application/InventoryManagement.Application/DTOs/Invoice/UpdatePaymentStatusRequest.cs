using InventoryManagement.Domain.Enums;

namespace InventoryManagement.Application.DTOs.Invoice;

public class UpdatePaymentStatusRequest
{
    public int InvoiceId { get; set; }
    public PaymentStatus PaymentStatus { get; set; }
    public decimal? PaidAmount { get; set; }
    public DateTime? PaymentDate { get; set; }
}

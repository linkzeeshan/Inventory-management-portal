using InventoryManagement.Domain.Enums;

namespace InventoryManagement.Application.DTOs.Invoice;

public class InvoiceFilterRequest
{
    public int? CustomerId { get; set; }
    public PaymentStatus? PaymentStatus { get; set; }
    public DateTime? FromDate { get; set; }
    public DateTime? ToDate { get; set; }
    public string? Search { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 20;
    public string? SortBy { get; set; }
    public string? SortOrder { get; set; }
}

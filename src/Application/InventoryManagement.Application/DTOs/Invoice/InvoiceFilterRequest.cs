namespace InventoryManagement.Application.DTOs.Invoice;

public class InvoiceFilterRequest
{
    public int? CustomerId { get; set; }
    public string? PaymentStatus { get; set; }
    public DateTime? InvoiceDateFrom { get; set; }
    public DateTime? InvoiceDateTo { get; set; }
    public string? SearchTerm { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 20;
    public string? SortBy { get; set; }
    public bool SortDescending { get; set; } = true;
}

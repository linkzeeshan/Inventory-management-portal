namespace InventoryManagement.Application.DTOs.Invoice;

public class CreateInvoiceRequest
{
    public DateTime InvoiceDate { get; set; }
    public int CustomerId { get; set; }
    public DateTime? DueDate { get; set; }
    public List<CreateInvoiceItemRequest> Items { get; set; } = new();
    public List<CreateInvoiceChargeRequest> Charges { get; set; } = new();
    public string? Comments { get; set; }
}

public class CreateInvoiceItemRequest
{
    public int? DeliveryOrderId { get; set; }
    public int ItemId { get; set; }
    public string? Description { get; set; }
    public decimal Quantity { get; set; }
    public decimal RatePerUnit { get; set; }
}

public class CreateInvoiceChargeRequest
{
    public string ChargeType { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public string? Description { get; set; }
}

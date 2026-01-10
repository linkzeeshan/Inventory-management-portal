namespace InventoryManagement.Application.DTOs.Invoice;

public class InvoiceItemDto
{
    public int Id { get; set; }
    public int? DeliveryOrderId { get; set; }
    public string? DONumber { get; set; }
    public int ItemId { get; set; }
    public string? ItemName { get; set; }
    public string? Description { get; set; }
    public decimal Quantity { get; set; }
    public decimal RatePerUnit { get; set; }
    public decimal Amount { get; set; }
}

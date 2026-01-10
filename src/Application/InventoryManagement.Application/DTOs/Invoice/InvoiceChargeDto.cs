namespace InventoryManagement.Application.DTOs.Invoice;

public class InvoiceChargeDto
{
    public int Id { get; set; }
    public string ChargeType { get; set; } = string.Empty; // Weight, Tulai, Plastic, Bardana, Cartage
    public decimal Amount { get; set; }
    public string? Description { get; set; }
}

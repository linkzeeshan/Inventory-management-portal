namespace InventoryManagement.Application.DTOs.Dashboard;

public class AtRiskItemDto
{
    public string Type { get; set; } = string.Empty; // Booking, DO, Invoice, Stock
    public int Id { get; set; }
    public string Reference { get; set; } = string.Empty;
    public string Issue { get; set; } = string.Empty;
    public string Severity { get; set; } = string.Empty; // High, Medium, Low
    public DateTime? DueDate { get; set; }
}

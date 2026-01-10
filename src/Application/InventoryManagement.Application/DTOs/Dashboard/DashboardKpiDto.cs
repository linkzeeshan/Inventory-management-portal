namespace InventoryManagement.Application.DTOs.Dashboard;

public class DashboardKpiDto
{
    public int TotalBookingsThisMonth { get; set; }
    public Dictionary<string, int> BookingsByStatus { get; set; } = new();
    public decimal TotalStockInHand { get; set; }
    public int DOsExpiringSoon { get; set; }
    public int UnpaidInvoicesCount { get; set; }
    public decimal UnpaidInvoicesAmount { get; set; }
    public int PaidInvoicesCount { get; set; }
    public decimal PaidInvoicesAmount { get; set; }
}

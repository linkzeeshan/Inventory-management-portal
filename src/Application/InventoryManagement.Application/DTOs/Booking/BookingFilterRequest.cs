namespace InventoryManagement.Application.DTOs.Booking;

public class BookingFilterRequest
{
    public string? Status { get; set; }
    public int? CompanyId { get; set; }
    public int? PartyId { get; set; }
    public DateTime? BookingDateFrom { get; set; }
    public DateTime? BookingDateTo { get; set; }
    public string? SearchTerm { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 20;
    public string? SortBy { get; set; }
    public bool SortDescending { get; set; } = true;
}

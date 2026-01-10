namespace InventoryManagement.Application.DTOs.Booking;

public class ChangeBookingStatusRequest
{
    public int BookingId { get; set; }
    public string NewStatus { get; set; } = string.Empty;
    public string? Remarks { get; set; }
}

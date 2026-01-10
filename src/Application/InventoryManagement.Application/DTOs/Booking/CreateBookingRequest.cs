namespace InventoryManagement.Application.DTOs.Booking;

public class CreateBookingRequest
{
    public int CompanyId { get; set; }
    public int? ShippingLineId { get; set; }
    public string? BLNumber { get; set; }
    public string? InvoiceNumber { get; set; }
    public DateTime? BookingDate { get; set; }
    public DateTime? ShipmentDate { get; set; }
    public int? CountryId { get; set; }
    public int PartyId { get; set; }
    public string? BookingFor { get; set; }
    public string? ContainerNumber { get; set; }
    public int? AgentId { get; set; }
    public int? NumberOfContainers { get; set; }
    public decimal? Weight { get; set; }
    public decimal? Price { get; set; }
    public decimal? TotalAmount { get; set; }
    public decimal? Commission { get; set; }
    public decimal? DocWeight { get; set; }
    public decimal? DocPerTonAmount { get; set; }
    public decimal? DocTotalAmount { get; set; }
    public decimal? AdvanceAmount { get; set; }
    public decimal? AdvancePaid { get; set; }
    public decimal? RemainingAdvance { get; set; }
    public DateTime? ArrivalDate { get; set; }
    public int? BankId { get; set; }
    public int? DetentionFreeDays { get; set; }
    public DateTime? FreeTimeTo { get; set; }
    public string? Comments { get; set; }
}

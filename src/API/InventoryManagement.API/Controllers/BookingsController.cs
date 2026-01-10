using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using InventoryManagement.Application.DTOs.Booking;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Application.Interfaces;

namespace InventoryManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class BookingsController : ControllerBase
{
    private readonly IBookingService _bookingService;

    public BookingsController(IBookingService bookingService)
    {
        _bookingService = bookingService;
    }

    [HttpGet]
    public async Task<ActionResult<ApiResponse<PagedResult<BookingDto>>>> GetBookings([FromQuery] BookingFilterRequest filter)
    {
        var result = await _bookingService.GetBookingsAsync(filter);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<PagedResult<BookingDto>>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<PagedResult<BookingDto>>.SuccessResponse(result.Data!));
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ApiResponse<BookingDto>>> GetBooking(int id)
    {
        var result = await _bookingService.GetBookingByIdAsync(id);
        
        if (!result.IsSuccess)
            return NotFound(ApiResponse<BookingDto>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<BookingDto>.SuccessResponse(result.Data!));
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Operations")]
    public async Task<ActionResult<ApiResponse<BookingDto>>> CreateBooking([FromBody] CreateBookingRequest request)
    {
        var userId = GetUserId();
        var result = await _bookingService.CreateBookingAsync(request, userId);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<BookingDto>.ErrorResponse(result.Message!));

        return CreatedAtAction(nameof(GetBooking), new { id = result.Data!.Id }, 
            ApiResponse<BookingDto>.SuccessResponse(result.Data));
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin,Operations")]
    public async Task<ActionResult<ApiResponse<BookingDto>>> UpdateBooking(int id, [FromBody] CreateBookingRequest request)
    {
        var userId = GetUserId();
        var updateRequest = new UpdateBookingRequest
        {
            Id = id,
            CompanyId = request.CompanyId,
            ShippingLineId = request.ShippingLineId,
            BLNumber = request.BLNumber,
            InvoiceNumber = request.InvoiceNumber,
            BookingDate = request.BookingDate,
            ShipmentDate = request.ShipmentDate,
            CountryId = request.CountryId,
            PartyId = request.PartyId,
            BookingFor = request.BookingFor,
            ContainerNumber = request.ContainerNumber,
            AgentId = request.AgentId,
            NumberOfContainers = request.NumberOfContainers,
            Weight = request.Weight,
            Price = request.Price,
            TotalAmount = request.TotalAmount,
            Commission = request.Commission,
            DocWeight = request.DocWeight,
            DocPerTonAmount = request.DocPerTonAmount,
            DocTotalAmount = request.DocTotalAmount,
            AdvanceAmount = request.AdvanceAmount,
            AdvancePaid = request.AdvancePaid,
            RemainingAdvance = request.RemainingAdvance,
            ArrivalDate = request.ArrivalDate,
            BankId = request.BankId,
            DetentionFreeDays = request.DetentionFreeDays,
            FreeTimeTo = request.FreeTimeTo,
            Comments = request.Comments
        };

        var result = await _bookingService.UpdateBookingAsync(updateRequest, userId);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<BookingDto>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<BookingDto>.SuccessResponse(result.Data!));
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ApiResponse<object>>> DeleteBooking(int id)
    {
        var userId = GetUserId();
        var result = await _bookingService.DeleteBookingAsync(id, userId);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<object>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<object>.SuccessResponse(new { }, result.Message));
    }

    [HttpPatch("{id}/status")]
    [Authorize(Roles = "Admin,Operations")]
    public async Task<ActionResult<ApiResponse<BookingDto>>> ChangeStatus(int id, [FromBody] ChangeStatusRequest request)
    {
        var userId = GetUserId();
        var changeRequest = new ChangeBookingStatusRequest
        {
            BookingId = id,
            NewStatus = request.Status,
            Remarks = request.Remarks
        };

        var result = await _bookingService.ChangeStatusAsync(changeRequest, userId);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<BookingDto>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<BookingDto>.SuccessResponse(result.Data!));
    }

    [HttpGet("{id}/audit")]
    public async Task<ActionResult<ApiResponse<List<object>>>> GetAuditLog(int id)
    {
        var result = await _bookingService.GetAuditLogAsync(id);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<List<object>>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<List<object>>.SuccessResponse(result.Data!));
    }

    private int GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        return int.Parse(userIdClaim!);
    }
}

public class ChangeStatusRequest
{
    public string Status { get; set; } = string.Empty;
    public string? Remarks { get; set; }
}

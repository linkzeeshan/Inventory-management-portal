using InventoryManagement.Application.DTOs.Booking;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Domain.Common;

namespace InventoryManagement.Application.Interfaces;

public interface IBookingService
{
    Task<Result<PagedResult<BookingDto>>> GetBookingsAsync(BookingFilterRequest filter);
    Task<Result<BookingDto>> GetBookingByIdAsync(int id);
    Task<Result<BookingDto>> CreateBookingAsync(CreateBookingRequest request, int userId);
    Task<Result<BookingDto>> UpdateBookingAsync(UpdateBookingRequest request, int userId);
    Task<Result> DeleteBookingAsync(int id, int userId);
    Task<Result<BookingDto>> ChangeStatusAsync(ChangeBookingStatusRequest request, int userId);
    Task<Result<List<object>>> GetAuditLogAsync(int bookingId);
}

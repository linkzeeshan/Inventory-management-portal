using Microsoft.EntityFrameworkCore;
using InventoryManagement.Application.DTOs.Booking;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Common;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Enums;
using InventoryManagement.Domain.Interfaces;

namespace InventoryManagement.Application.Services;

public class BookingService : IBookingService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IAuditService _auditService;

    public BookingService(IUnitOfWork unitOfWork, IAuditService auditService)
    {
        _unitOfWork = unitOfWork;
        _auditService = auditService;
    }

    public async Task<Result<PagedResult<BookingDto>>> GetBookingsAsync(BookingFilterRequest filter)
    {
        var query = await _unitOfWork.Bookings.GetAllAsync();
        var bookingsQuery = query.AsQueryable();

        // Apply filters
        if (!string.IsNullOrEmpty(filter.Status))
        {
            if (Enum.TryParse<BookingStatus>(filter.Status, out var status))
            {
                bookingsQuery = bookingsQuery.Where(b => b.Status == status);
            }
        }

        if (filter.CompanyId.HasValue)
            bookingsQuery = bookingsQuery.Where(b => b.CompanyId == filter.CompanyId.Value);

        if (filter.PartyId.HasValue)
            bookingsQuery = bookingsQuery.Where(b => b.PartyId == filter.PartyId.Value);

        if (filter.BookingDateFrom.HasValue)
            bookingsQuery = bookingsQuery.Where(b => b.BookingDate >= filter.BookingDateFrom.Value);

        if (filter.BookingDateTo.HasValue)
            bookingsQuery = bookingsQuery.Where(b => b.BookingDate <= filter.BookingDateTo.Value);

        if (!string.IsNullOrEmpty(filter.SearchTerm))
        {
            var searchLower = filter.SearchTerm.ToLower();
            bookingsQuery = bookingsQuery.Where(b =>
                b.DocumentNumber.ToLower().Contains(searchLower) ||
                (b.BLNumber != null && b.BLNumber.ToLower().Contains(searchLower)) ||
                (b.InvoiceNumber != null && b.InvoiceNumber.ToLower().Contains(searchLower)));
        }

        // Sorting
        bookingsQuery = filter.SortDescending
            ? bookingsQuery.OrderByDescending(b => b.CreatedAt)
            : bookingsQuery.OrderBy(b => b.CreatedAt);

        var totalCount = bookingsQuery.Count();
        var items = bookingsQuery
            .Skip((filter.Page - 1) * filter.PageSize)
            .Take(filter.PageSize)
            .ToList();

        // Load related entities
        var companyIds = items.Where(b => b.CompanyId > 0).Select(b => b.CompanyId).Distinct().ToList();
        var partyIds = items.Where(b => b.PartyId > 0).Select(b => b.PartyId).Distinct().ToList();

        var companies = companyIds.Any() ? await _unitOfWork.Companies.FindAsync(c => companyIds.Contains(c.Id)) : new List<Domain.Entities.MasterData.Company>();
        var parties = partyIds.Any() ? await _unitOfWork.Parties.FindAsync(p => partyIds.Contains(p.Id)) : new List<Domain.Entities.MasterData.Party>();

        var dtos = items.Select(b => MapToDto(b, companies, parties)).ToList();

        var result = new PagedResult<BookingDto>
        {
            Items = dtos,
            TotalCount = totalCount,
            Page = filter.Page,
            PageSize = filter.PageSize
        };

        return Result<PagedResult<BookingDto>>.Success(result);
    }

    public async Task<Result<BookingDto>> GetBookingByIdAsync(int id)
    {
        var booking = await _unitOfWork.Bookings.GetByIdAsync(id);
        if (booking == null)
            return Result<BookingDto>.Failure("Booking not found");

        var companies = await _unitOfWork.Companies.GetAllAsync();
        var parties = await _unitOfWork.Parties.GetAllAsync();

        var dto = MapToDto(booking, companies, parties);
        return Result<BookingDto>.Success(dto);
    }

    public async Task<Result<BookingDto>> CreateBookingAsync(CreateBookingRequest request, int userId)
    {
        // Generate document number
        var lastBooking = (await _unitOfWork.Bookings.GetAllAsync())
            .OrderByDescending(b => b.Id)
            .FirstOrDefault();
        var nextNumber = (lastBooking?.Id ?? 0) + 1;
        var documentNumber = $"BK{nextNumber:D6}";

        var booking = new Booking
        {
            DocumentNumber = documentNumber,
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
            Status = BookingStatus.TTPayable,
            Comments = request.Comments,
            CreatedBy = userId
        };

        await _unitOfWork.Bookings.AddAsync(booking);
        await _unitOfWork.SaveChangesAsync();

        await _auditService.LogAsync("Booking", booking.Id, "Created", null, null, null, userId);

        return await GetBookingByIdAsync(booking.Id);
    }

    public async Task<Result<BookingDto>> UpdateBookingAsync(UpdateBookingRequest request, int userId)
    {
        var booking = await _unitOfWork.Bookings.GetByIdAsync(request.Id);
        if (booking == null)
            return Result<BookingDto>.Failure("Booking not found");

        // Update fields
        booking.CompanyId = request.CompanyId;
        booking.ShippingLineId = request.ShippingLineId;
        booking.BLNumber = request.BLNumber;
        booking.InvoiceNumber = request.InvoiceNumber;
        booking.BookingDate = request.BookingDate;
        booking.ShipmentDate = request.ShipmentDate;
        booking.CountryId = request.CountryId;
        booking.PartyId = request.PartyId;
        booking.BookingFor = request.BookingFor;
        booking.ContainerNumber = request.ContainerNumber;
        booking.AgentId = request.AgentId;
        booking.NumberOfContainers = request.NumberOfContainers;
        booking.Weight = request.Weight;
        booking.Price = request.Price;
        booking.TotalAmount = request.TotalAmount;
        booking.Commission = request.Commission;
        booking.DocWeight = request.DocWeight;
        booking.DocPerTonAmount = request.DocPerTonAmount;
        booking.DocTotalAmount = request.DocTotalAmount;
        booking.AdvanceAmount = request.AdvanceAmount;
        booking.AdvancePaid = request.AdvancePaid;
        booking.RemainingAdvance = request.RemainingAdvance;
        booking.ArrivalDate = request.ArrivalDate;
        booking.BankId = request.BankId;
        booking.DetentionFreeDays = request.DetentionFreeDays;
        booking.FreeTimeTo = request.FreeTimeTo;
        booking.Comments = request.Comments;
        booking.UpdatedBy = userId;

        await _unitOfWork.Bookings.UpdateAsync(booking);
        await _unitOfWork.SaveChangesAsync();

        await _auditService.LogAsync("Booking", booking.Id, "Updated", null, null, null, userId);

        return await GetBookingByIdAsync(booking.Id);
    }

    public async Task<Result> DeleteBookingAsync(int id, int userId)
    {
        var booking = await _unitOfWork.Bookings.GetByIdAsync(id);
        if (booking == null)
            return Result.Failure("Booking not found");

        booking.UpdatedBy = userId;
        await _unitOfWork.Bookings.DeleteAsync(id);
        await _unitOfWork.SaveChangesAsync();

        await _auditService.LogAsync("Booking", id, "Deleted", null, null, null, userId);

        return Result.Success("Booking deleted successfully");
    }

    public async Task<Result<BookingDto>> ChangeStatusAsync(ChangeBookingStatusRequest request, int userId)
    {
        var booking = await _unitOfWork.Bookings.GetByIdAsync(request.BookingId);
        if (booking == null)
            return Result<BookingDto>.Failure("Booking not found");

        if (!Enum.TryParse<BookingStatus>(request.NewStatus, out var newStatus))
            return Result<BookingDto>.Failure("Invalid status");

        var oldStatus = booking.Status.ToString();
        booking.Status = newStatus;
        booking.UpdatedBy = userId;

        await _unitOfWork.Bookings.UpdateAsync(booking);
        await _unitOfWork.SaveChangesAsync();

        await _auditService.LogAsync("Booking", booking.Id, "StatusChanged", "Status", oldStatus, newStatus.ToString(), userId);

        // If status changed to GateOutCleared, trigger stock lot creation readiness
        if (newStatus == BookingStatus.GateOutCleared)
        {
            // This is where you would trigger stock lot creation or notification
            // For now, just log it
            await _auditService.LogAsync("Booking", booking.Id, "GateOutCleared", null, null, "Ready for stock entry", userId);
        }

        return await GetBookingByIdAsync(booking.Id);
    }

    public async Task<Result<List<object>>> GetAuditLogAsync(int bookingId)
    {
        return await _auditService.GetAuditLogsAsync("Booking", bookingId);
    }

    private BookingDto MapToDto(Booking booking, IEnumerable<Domain.Entities.MasterData.Company> companies, IEnumerable<Domain.Entities.MasterData.Party> parties)
    {
        var company = companies.FirstOrDefault(c => c.Id == booking.CompanyId);
        var party = parties.FirstOrDefault(p => p.Id == booking.PartyId);

        return new BookingDto
        {
            Id = booking.Id,
            DocumentNumber = booking.DocumentNumber,
            CompanyId = booking.CompanyId,
            CompanyName = company?.Name,
            ShippingLineId = booking.ShippingLineId,
            BLNumber = booking.BLNumber,
            InvoiceNumber = booking.InvoiceNumber,
            BookingDate = booking.BookingDate,
            ShipmentDate = booking.ShipmentDate,
            CountryId = booking.CountryId,
            PartyId = booking.PartyId,
            PartyName = party?.Name,
            BookingFor = booking.BookingFor,
            ContainerNumber = booking.ContainerNumber,
            AgentId = booking.AgentId,
            NumberOfContainers = booking.NumberOfContainers,
            Weight = booking.Weight,
            Price = booking.Price,
            TotalAmount = booking.TotalAmount,
            Commission = booking.Commission,
            DocWeight = booking.DocWeight,
            DocPerTonAmount = booking.DocPerTonAmount,
            DocTotalAmount = booking.DocTotalAmount,
            AdvanceAmount = booking.AdvanceAmount,
            AdvancePaid = booking.AdvancePaid,
            RemainingAdvance = booking.RemainingAdvance,
            ArrivalDate = booking.ArrivalDate,
            BankId = booking.BankId,
            DetentionFreeDays = booking.DetentionFreeDays,
            FreeTimeTo = booking.FreeTimeTo,
            Status = booking.Status.ToString(),
            Comments = booking.Comments,
            CreatedAt = booking.CreatedAt,
            UpdatedAt = booking.UpdatedAt
        };
    }
}

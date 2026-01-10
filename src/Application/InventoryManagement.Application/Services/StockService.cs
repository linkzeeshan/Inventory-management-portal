using Microsoft.EntityFrameworkCore;
using InventoryManagement.Application.DTOs.Stock;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Common;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Enums;
using InventoryManagement.Domain.Interfaces;

namespace InventoryManagement.Application.Services;

public class StockService : IStockService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IAuditService _auditService;

    public StockService(IUnitOfWork unitOfWork, IAuditService auditService)
    {
        _unitOfWork = unitOfWork;
        _auditService = auditService;
    }

    public async Task<Result<PagedResult<StockLotDto>>> GetStockLotsAsync(StockFilterRequest filter)
    {
        var query = await _unitOfWork.StockLots.GetAllAsync();
        var lotsQuery = query.AsQueryable();

        // Apply filters
        if (filter.GodownId.HasValue)
            lotsQuery = lotsQuery.Where(s => s.GodownId == filter.GodownId.Value);

        if (filter.ItemId.HasValue)
            lotsQuery = lotsQuery.Where(s => s.ItemId == filter.ItemId.Value);

        if (!string.IsNullOrEmpty(filter.SearchTerm))
        {
            var searchLower = filter.SearchTerm.ToLower();
            lotsQuery = lotsQuery.Where(s =>
                s.LotNumber.ToLower().Contains(searchLower) ||
                (s.ItemDescription != null && s.ItemDescription.ToLower().Contains(searchLower)));
        }

        // Sorting
        lotsQuery = filter.SortDescending
            ? lotsQuery.OrderByDescending(s => s.CreatedAt)
            : lotsQuery.OrderBy(s => s.CreatedAt);

        var lots = lotsQuery.ToList();

        // Calculate in-hand for each lot
        var lotsWithInHand = new List<(StockLot lot, decimal inHand, decimal sold)>();
        foreach (var lot in lots)
        {
            var movements = await _unitOfWork.StockMovements.FindAsync(m => m.StockLotId == lot.Id);
            var sold = movements.Where(m => m.MovementType == MovementType.DODeduction).Sum(m => Math.Abs(m.Quantity));
            var inHand = lot.InitialBalance - sold;
            
            lotsWithInHand.Add((lot, inHand, sold));
        }

        // Filter by in-hand if requested
        if (filter.InHandOnly == true)
        {
            lotsWithInHand = lotsWithInHand.Where(l => l.inHand > 0).ToList();
        }

        var totalCount = lotsWithInHand.Count;
        var pagedLots = lotsWithInHand
            .Skip((filter.Page - 1) * filter.PageSize)
            .Take(filter.PageSize)
            .ToList();

        // Load related entities
        var godownIds = pagedLots.Select(l => l.lot.GodownId).Distinct().ToList();
        var itemIds = pagedLots.Select(l => l.lot.ItemId).Distinct().ToList();

        var godowns = await _unitOfWork.Godowns.FindAsync(g => godownIds.Contains(g.Id));
        var items = await _unitOfWork.Items.FindAsync(i => itemIds.Contains(i.Id));

        var dtos = pagedLots.Select(l => MapToDto(l.lot, l.sold, l.inHand, godowns, items)).ToList();

        var result = new PagedResult<StockLotDto>
        {
            Items = dtos,
            TotalCount = totalCount,
            Page = filter.Page,
            PageSize = filter.PageSize
        };

        return Result<PagedResult<StockLotDto>>.Success(result);
    }

    public async Task<Result<StockLotDto>> GetStockLotByIdAsync(int id)
    {
        var lot = await _unitOfWork.StockLots.GetByIdAsync(id);
        if (lot == null)
            return Result<StockLotDto>.Failure("Stock lot not found");

        var movements = await _unitOfWork.StockMovements.FindAsync(m => m.StockLotId == id);
        var sold = movements.Where(m => m.MovementType == MovementType.DODeduction).Sum(m => Math.Abs(m.Quantity));
        var inHand = lot.InitialBalance - sold;

        var godowns = await _unitOfWork.Godowns.GetAllAsync();
        var items = await _unitOfWork.Items.GetAllAsync();

        var dto = MapToDto(lot, sold, inHand, godowns, items);
        return Result<StockLotDto>.Success(dto);
    }

    public async Task<Result<StockLotDto>> CreateStockLotAsync(CreateStockLotRequest request, int userId)
    {
        // Generate lot number if not provided
        var lotNumber = request.LotNumber;
        if (string.IsNullOrEmpty(lotNumber))
        {
            var lastLot = (await _unitOfWork.StockLots.GetAllAsync())
                .OrderByDescending(l => l.Id)
                .FirstOrDefault();
            var nextNumber = (lastLot?.Id ?? 0) + 1;
            lotNumber = $"LOT{nextNumber:D6}";
        }

        // Check if lot number already exists
        var exists = await _unitOfWork.StockLots.ExistsAsync(l => l.LotNumber == lotNumber);
        if (exists)
            return Result<StockLotDto>.Failure("Lot number already exists");

        var lot = new StockLot
        {
            LotNumber = lotNumber,
            BookingId = request.BookingId,
            EntryDate = request.EntryDate,
            GodownId = request.GodownId,
            ItemId = request.ItemId,
            ItemDescription = request.ItemDescription,
            InitialBalance = request.InitialBalance,
            InitialWeight = request.InitialWeight,
            Packing = request.Packing,
            PackingType = request.PackingType,
            Rate = request.Rate,
            RateCount = request.RateCount,
            RatePerKG = request.RatePerKG,
            TotalAmount = request.TotalAmount,
            Comments = request.Comments,
            CreatedBy = userId
        };

        await _unitOfWork.StockLots.AddAsync(lot);
        await _unitOfWork.SaveChangesAsync();

        await _auditService.LogAsync("StockLot", lot.Id, "Created", null, null, $"Initial Balance: {lot.InitialBalance}", userId);

        return await GetStockLotByIdAsync(lot.Id);
    }

    public async Task<Result<StockLotDto>> UpdateStockLotAsync(int id, CreateStockLotRequest request, int userId)
    {
        var lot = await _unitOfWork.StockLots.GetByIdAsync(id);
        if (lot == null)
            return Result<StockLotDto>.Failure("Stock lot not found");

        // Update fields (but not InitialBalance - that requires adjustment)
        lot.EntryDate = request.EntryDate;
        lot.GodownId = request.GodownId;
        lot.ItemId = request.ItemId;
        lot.ItemDescription = request.ItemDescription;
        lot.InitialWeight = request.InitialWeight;
        lot.Packing = request.Packing;
        lot.PackingType = request.PackingType;
        lot.Rate = request.Rate;
        lot.RateCount = request.RateCount;
        lot.RatePerKG = request.RatePerKG;
        lot.TotalAmount = request.TotalAmount;
        lot.Comments = request.Comments;
        lot.UpdatedBy = userId;

        await _unitOfWork.StockLots.UpdateAsync(lot);
        await _unitOfWork.SaveChangesAsync();

        await _auditService.LogAsync("StockLot", lot.Id, "Updated", null, null, null, userId);

        return await GetStockLotByIdAsync(lot.Id);
    }

    public async Task<Result> DeleteStockLotAsync(int id, int userId)
    {
        var lot = await _unitOfWork.StockLots.GetByIdAsync(id);
        if (lot == null)
            return Result.Failure("Stock lot not found");

        // Check if there are any DOs against this lot
        var dos = await _unitOfWork.DeliveryOrders.FindAsync(d => d.StockLotId == id);
        if (dos.Any())
            return Result.Failure("Cannot delete stock lot with existing delivery orders");

        lot.UpdatedBy = userId;
        await _unitOfWork.StockLots.DeleteAsync(id);
        await _unitOfWork.SaveChangesAsync();

        await _auditService.LogAsync("StockLot", id, "Deleted", null, null, null, userId);

        return Result.Success("Stock lot deleted successfully");
    }

    public async Task<Result<List<StockMovementDto>>> GetStockMovementsAsync(int stockLotId)
    {
        var movements = await _unitOfWork.StockMovements.FindAsync(m => m.StockLotId == stockLotId);
        var movementsList = movements.OrderByDescending(m => m.CreatedAt).ToList();

        // Note: User lookups removed - use UserManager<ApplicationUser> in controller if needed
        var dtos = movementsList.Select(m => new StockMovementDto
        {
            Id = m.Id,
            StockLotId = m.StockLotId,
            MovementType = m.MovementType.ToString(),
            ReferenceType = m.ReferenceType,
            ReferenceId = m.ReferenceId,
            Quantity = m.Quantity,
            BalanceAfter = m.BalanceAfter,
            Remarks = m.Remarks,
            CreatedAt = m.CreatedAt,
            CreatedByName = m.CreatedBy?.ToString() ?? "System"
        }).ToList();

        return Result<List<StockMovementDto>>.Success(dtos);
    }

    public async Task<Result<decimal>> GetInHandQuantityAsync(int stockLotId)
    {
        var lot = await _unitOfWork.StockLots.GetByIdAsync(stockLotId);
        if (lot == null)
            return Result<decimal>.Failure("Stock lot not found");

        var movements = await _unitOfWork.StockMovements.FindAsync(m => m.StockLotId == stockLotId);
        var sold = movements.Where(m => m.MovementType == MovementType.DODeduction).Sum(m => Math.Abs(m.Quantity));
        var inHand = lot.InitialBalance - sold;

        return Result<decimal>.Success(inHand);
    }

    public async Task<Result> RecordMovementAsync(int stockLotId, string movementType, decimal quantity, int? referenceId, string? remarks, int userId)
    {
        var lot = await _unitOfWork.StockLots.GetByIdAsync(stockLotId);
        if (lot == null)
            return Result.Failure("Stock lot not found");

        if (!Enum.TryParse<MovementType>(movementType, out var type))
            return Result.Failure("Invalid movement type");

        // Calculate current balance
        var inHandResult = await GetInHandQuantityAsync(stockLotId);
        if (!inHandResult.IsSuccess)
            return Result.Failure(inHandResult.Message!);

        var currentBalance = inHandResult.Data;
        var newBalance = currentBalance + quantity;

        // Prevent negative stock
        if (newBalance < 0)
            return Result.Failure($"Insufficient stock. Available: {currentBalance}, Requested: {Math.Abs(quantity)}");

        var movement = new StockMovement
        {
            StockLotId = stockLotId,
            MovementType = type,
            ReferenceType = referenceId.HasValue ? "DeliveryOrder" : "Manual",
            ReferenceId = referenceId,
            Quantity = quantity,
            BalanceAfter = newBalance,
            Remarks = remarks,
            CreatedBy = userId
        };

        await _unitOfWork.StockMovements.AddAsync(movement);
        await _unitOfWork.SaveChangesAsync();

        await _auditService.LogAsync("StockMovement", movement.Id, "Created", null, null, $"Qty: {quantity}, Balance: {newBalance}", userId);

        return Result.Success("Stock movement recorded successfully");
    }

    private StockLotDto MapToDto(StockLot lot, decimal sold, decimal inHand, IEnumerable<Domain.Entities.MasterData.Godown> godowns, IEnumerable<Domain.Entities.MasterData.Item> items)
    {
        var godown = godowns.FirstOrDefault(g => g.Id == lot.GodownId);
        var item = items.FirstOrDefault(i => i.Id == lot.ItemId);

        return new StockLotDto
        {
            Id = lot.Id,
            LotNumber = lot.LotNumber,
            BookingId = lot.BookingId,
            EntryDate = lot.EntryDate,
            GodownId = lot.GodownId,
            GodownName = godown?.Name,
            ItemId = lot.ItemId,
            ItemName = item?.Name,
            ItemDescription = lot.ItemDescription,
            InitialBalance = lot.InitialBalance,
            InitialWeight = lot.InitialWeight,
            QuantitySold = sold,
            InHandQuantity = inHand,
            Packing = lot.Packing,
            PackingType = lot.PackingType,
            Rate = lot.Rate,
            RateCount = lot.RateCount,
            RatePerKG = lot.RatePerKG,
            TotalAmount = lot.TotalAmount,
            Comments = lot.Comments,
            CreatedAt = lot.CreatedAt
        };
    }
}

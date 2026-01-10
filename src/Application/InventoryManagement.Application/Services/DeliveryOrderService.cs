using InventoryManagement.Application.DTOs.DeliveryOrder;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Common;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Enums;
using InventoryManagement.Domain.Interfaces;
using InventoryManagement.Domain.Exceptions;

namespace InventoryManagement.Application.Services;

public class DeliveryOrderService : IDeliveryOrderService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IStockService _stockService;
    private readonly IAuditService _auditService;

    public DeliveryOrderService(IUnitOfWork unitOfWork, IStockService stockService, IAuditService auditService)
    {
        _unitOfWork = unitOfWork;
        _stockService = stockService;
        _auditService = auditService;
    }

    public async Task<Result<PagedResult<DeliveryOrderDto>>> GetDeliveryOrdersAsync(DOFilterRequest filter)
    {
        var query = await _unitOfWork.DeliveryOrders.GetAllAsync();
        var dosQuery = query.AsQueryable();

        // Apply filters
        if (filter.BuyerId.HasValue)
            dosQuery = dosQuery.Where(d => d.BuyerId == filter.BuyerId.Value);

        if (filter.StockLotId.HasValue)
            dosQuery = dosQuery.Where(d => d.StockLotId == filter.StockLotId.Value);

        if (!string.IsNullOrEmpty(filter.Status))
        {
            if (Enum.TryParse<DOStatus>(filter.Status, out var status))
            {
                dosQuery = dosQuery.Where(d => d.Status == status);
            }
        }

        if (filter.ExpiringOnly == true)
        {
            var today = DateTime.UtcNow.Date;
            var threeDaysFromNow = today.AddDays(3);
            dosQuery = dosQuery.Where(d => d.ExpiryDate >= today && d.ExpiryDate <= threeDaysFromNow && d.Status == DOStatus.Active);
        }

        if (filter.DODateFrom.HasValue)
            dosQuery = dosQuery.Where(d => d.DODate >= filter.DODateFrom.Value);

        if (filter.DODateTo.HasValue)
            dosQuery = dosQuery.Where(d => d.DODate <= filter.DODateTo.Value);

        if (!string.IsNullOrEmpty(filter.SearchTerm))
        {
            var searchLower = filter.SearchTerm.ToLower();
            dosQuery = dosQuery.Where(d => d.DONumber.ToLower().Contains(searchLower));
        }

        // Sorting
        dosQuery = filter.SortDescending
            ? dosQuery.OrderByDescending(d => d.CreatedAt)
            : dosQuery.OrderBy(d => d.CreatedAt);

        var totalCount = dosQuery.Count();
        var items = dosQuery
            .Skip((filter.Page - 1) * filter.PageSize)
            .Take(filter.PageSize)
            .ToList();

        // Load related entities
        var buyerIds = items.Select(d => d.BuyerId).Distinct().ToList();
        var itemIds = items.Select(d => d.ItemId).Distinct().ToList();
        var lotIds = items.Select(d => d.StockLotId).Distinct().ToList();

        var buyers = await _unitOfWork.Parties.FindAsync(p => buyerIds.Contains(p.Id));
        var itemsData = await _unitOfWork.Items.FindAsync(i => itemIds.Contains(i.Id));
        var lots = await _unitOfWork.StockLots.FindAsync(l => lotIds.Contains(l.Id));

        var dtos = items.Select(d => MapToDto(d, buyers, itemsData, lots)).ToList();

        var result = new PagedResult<DeliveryOrderDto>
        {
            Items = dtos,
            TotalCount = totalCount,
            Page = filter.Page,
            PageSize = filter.PageSize
        };

        return Result<PagedResult<DeliveryOrderDto>>.Success(result);
    }

    public async Task<Result<DeliveryOrderDto>> GetDeliveryOrderByIdAsync(int id)
    {
        var deliveryOrder = await _unitOfWork.DeliveryOrders.GetByIdAsync(id);
        if (deliveryOrder == null)
            return Result<DeliveryOrderDto>.Failure("Delivery order not found");

        var buyers = await _unitOfWork.Parties.GetAllAsync();
        var items = await _unitOfWork.Items.GetAllAsync();
        var lots = await _unitOfWork.StockLots.GetAllAsync();

        var dto = MapToDto(deliveryOrder, buyers, items, lots);
        return Result<DeliveryOrderDto>.Success(dto);
    }

    public async Task<Result<DeliveryOrderDto>> CreateDeliveryOrderAsync(CreateDORequest request, int userId)
    {
        // Validate stock availability
        var availableResult = await GetAvailableStockAsync(request.StockLotId);
        if (!availableResult.IsSuccess)
            return Result<DeliveryOrderDto>.Failure(availableResult.Message!);

        if (availableResult.Data < request.Quantity)
        {
            return Result<DeliveryOrderDto>.Failure(
                $"Insufficient stock. Available: {availableResult.Data}, Requested: {request.Quantity}");
        }

        // Generate DO number
        var lastDO = (await _unitOfWork.DeliveryOrders.GetAllAsync())
            .OrderByDescending(d => d.Id)
            .FirstOrDefault();
        var nextNumber = (lastDO?.Id ?? 0) + 1;
        var doNumber = $"DO{nextNumber:D6}";

        // Calculate expiry date
        var expiryDate = request.DODate.AddDays(request.ValidityDays);

        var deliveryOrder = new DeliveryOrder
        {
            DONumber = doNumber,
            DODate = request.DODate,
            ValidityDays = request.ValidityDays,
            ExpiryDate = expiryDate,
            BuyerId = request.BuyerId,
            ItemId = request.ItemId,
            StockLotId = request.StockLotId,
            Quantity = request.Quantity,
            BrokerId = request.BrokerId,
            GodownId = request.GodownId,
            WeightOption = !string.IsNullOrEmpty(request.WeightOption) && Enum.TryParse<WeightOption>(request.WeightOption, out var wo) ? wo : null,
            Status = DOStatus.Active,
            Comments = request.Comments,
            CreatedBy = userId
        };

        await _unitOfWork.DeliveryOrders.AddAsync(deliveryOrder);

        // Record stock movement (deduction)
        var movementResult = await _stockService.RecordMovementAsync(
            request.StockLotId,
            MovementType.DODeduction.ToString(),
            -request.Quantity,
            deliveryOrder.Id,
            $"DO {doNumber} created",
            userId);

        if (!movementResult.IsSuccess)
        {
            return Result<DeliveryOrderDto>.Failure(movementResult.Message!);
        }

        await _unitOfWork.SaveChangesAsync();

        await _auditService.LogAsync("DeliveryOrder", deliveryOrder.Id, "Created", null, null, $"Quantity: {request.Quantity}", userId);

        return await GetDeliveryOrderByIdAsync(deliveryOrder.Id);
    }

    public async Task<Result<DeliveryOrderDto>> UpdateDeliveryOrderAsync(int id, CreateDORequest request, int userId)
    {
        var deliveryOrder = await _unitOfWork.DeliveryOrders.GetByIdAsync(id);
        if (deliveryOrder == null)
            return Result<DeliveryOrderDto>.Failure("Delivery order not found");

        if (deliveryOrder.Status != DOStatus.Active)
            return Result<DeliveryOrderDto>.Failure("Cannot update non-active delivery order");

        // If quantity changed, need to adjust stock
        if (deliveryOrder.Quantity != request.Quantity)
        {
            var difference = request.Quantity - deliveryOrder.Quantity;
            
            // Check if new quantity is available
            var availableResult = await GetAvailableStockAsync(request.StockLotId);
            if (!availableResult.IsSuccess)
                return Result<DeliveryOrderDto>.Failure(availableResult.Message!);

            if (difference > 0 && availableResult.Data < difference)
            {
                return Result<DeliveryOrderDto>.Failure(
                    $"Insufficient stock for increase. Available: {availableResult.Data}, Additional needed: {difference}");
            }

            // Record adjustment
            var movementResult = await _stockService.RecordMovementAsync(
                request.StockLotId,
                MovementType.Adjustment.ToString(),
                -difference,
                id,
                $"DO {deliveryOrder.DONumber} quantity adjusted",
                userId);

            if (!movementResult.IsSuccess)
                return Result<DeliveryOrderDto>.Failure(movementResult.Message!);
        }

        // Update fields
        deliveryOrder.DODate = request.DODate;
        deliveryOrder.ValidityDays = request.ValidityDays;
        deliveryOrder.ExpiryDate = request.DODate.AddDays(request.ValidityDays);
        deliveryOrder.BuyerId = request.BuyerId;
        deliveryOrder.ItemId = request.ItemId;
        deliveryOrder.Quantity = request.Quantity;
        deliveryOrder.BrokerId = request.BrokerId;
        deliveryOrder.GodownId = request.GodownId;
        deliveryOrder.WeightOption = !string.IsNullOrEmpty(request.WeightOption) && Enum.TryParse<WeightOption>(request.WeightOption, out var wo) ? wo : null;
        deliveryOrder.Comments = request.Comments;
        deliveryOrder.UpdatedBy = userId;

        await _unitOfWork.DeliveryOrders.UpdateAsync(deliveryOrder);
        await _unitOfWork.SaveChangesAsync();

        await _auditService.LogAsync("DeliveryOrder", id, "Updated", null, null, null, userId);

        return await GetDeliveryOrderByIdAsync(id);
    }

    public async Task<Result> CancelDeliveryOrderAsync(int id, int userId)
    {
        var deliveryOrder = await _unitOfWork.DeliveryOrders.GetByIdAsync(id);
        if (deliveryOrder == null)
            return Result.Failure("Delivery order not found");

        if (deliveryOrder.Status == DOStatus.Cancelled)
            return Result.Failure("Delivery order is already cancelled");

        // Revert stock (add back the quantity)
        var movementResult = await _stockService.RecordMovementAsync(
            deliveryOrder.StockLotId,
            MovementType.Return.ToString(),
            deliveryOrder.Quantity,
            id,
            $"DO {deliveryOrder.DONumber} cancelled",
            userId);

        if (!movementResult.IsSuccess)
            return Result.Failure(movementResult.Message!);

        deliveryOrder.Status = DOStatus.Cancelled;
        deliveryOrder.UpdatedBy = userId;

        await _unitOfWork.DeliveryOrders.UpdateAsync(deliveryOrder);
        await _unitOfWork.SaveChangesAsync();

        await _auditService.LogAsync("DeliveryOrder", id, "Cancelled", "Status", DOStatus.Active.ToString(), DOStatus.Cancelled.ToString(), userId);

        return Result.Success("Delivery order cancelled successfully");
    }

    public async Task<Result<decimal>> GetAvailableStockAsync(int stockLotId)
    {
        return await _stockService.GetInHandQuantityAsync(stockLotId);
    }

    private DeliveryOrderDto MapToDto(DeliveryOrder deliveryOrder, IEnumerable<Domain.Entities.MasterData.Party> buyers, IEnumerable<Domain.Entities.MasterData.Item> items, IEnumerable<StockLot> lots)
    {
        var buyer = buyers.FirstOrDefault(b => b.Id == deliveryOrder.BuyerId);
        var item = items.FirstOrDefault(i => i.Id == deliveryOrder.ItemId);
        var lot = lots.FirstOrDefault(l => l.Id == deliveryOrder.StockLotId);

        return new DeliveryOrderDto
        {
            Id = deliveryOrder.Id,
            DONumber = deliveryOrder.DONumber,
            DODate = deliveryOrder.DODate,
            ValidityDays = deliveryOrder.ValidityDays,
            ExpiryDate = deliveryOrder.ExpiryDate,
            BuyerId = deliveryOrder.BuyerId,
            BuyerName = buyer?.Name,
            ItemId = deliveryOrder.ItemId,
            ItemName = item?.Name,
            StockLotId = deliveryOrder.StockLotId,
            LotNumber = lot?.LotNumber,
            Quantity = deliveryOrder.Quantity,
            BrokerId = deliveryOrder.BrokerId,
            GodownId = deliveryOrder.GodownId,
            WeightOption = deliveryOrder.WeightOption?.ToString(),
            Status = deliveryOrder.Status.ToString(),
            Comments = deliveryOrder.Comments,
            CreatedAt = deliveryOrder.CreatedAt
        };
    }
}

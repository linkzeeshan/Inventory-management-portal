using InventoryManagement.Application.DTOs.Stock;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Domain.Common;

namespace InventoryManagement.Application.Interfaces;

public interface IStockService
{
    Task<Result<PagedResult<StockLotDto>>> GetStockLotsAsync(StockFilterRequest filter);
    Task<Result<StockLotDto>> GetStockLotByIdAsync(int id);
    Task<Result<StockLotDto>> CreateStockLotAsync(CreateStockLotRequest request, int userId);
    Task<Result<StockLotDto>> UpdateStockLotAsync(int id, CreateStockLotRequest request, int userId);
    Task<Result> DeleteStockLotAsync(int id, int userId);
    Task<Result<List<StockMovementDto>>> GetStockMovementsAsync(int stockLotId);
    Task<Result<decimal>> GetInHandQuantityAsync(int stockLotId);
    Task<Result> RecordMovementAsync(int stockLotId, string movementType, decimal quantity, int? referenceId, string? remarks, int userId);
}

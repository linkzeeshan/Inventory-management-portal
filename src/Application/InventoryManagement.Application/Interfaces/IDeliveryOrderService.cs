using InventoryManagement.Application.DTOs.DeliveryOrder;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Domain.Common;

namespace InventoryManagement.Application.Interfaces;

public interface IDeliveryOrderService
{
    Task<Result<PagedResult<DeliveryOrderDto>>> GetDeliveryOrdersAsync(DOFilterRequest filter);
    Task<Result<DeliveryOrderDto>> GetDeliveryOrderByIdAsync(int id);
    Task<Result<DeliveryOrderDto>> CreateDeliveryOrderAsync(CreateDORequest request, int userId);
    Task<Result<DeliveryOrderDto>> UpdateDeliveryOrderAsync(int id, CreateDORequest request, int userId);
    Task<Result> CancelDeliveryOrderAsync(int id, int userId);
    Task<Result<decimal>> GetAvailableStockAsync(int stockLotId);
}

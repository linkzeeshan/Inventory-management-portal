using InventoryManagement.Application.DTOs.Dashboard;
using InventoryManagement.Domain.Common;

namespace InventoryManagement.Application.Interfaces;

public interface IDashboardService
{
    Task<Result<DashboardKpiDto>> GetKpisAsync();
    Task<Result<List<AtRiskItemDto>>> GetAtRiskItemsAsync();
}

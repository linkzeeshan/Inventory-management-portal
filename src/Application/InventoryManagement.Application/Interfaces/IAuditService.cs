using InventoryManagement.Domain.Common;

namespace InventoryManagement.Application.Interfaces;

public interface IAuditService
{
    Task LogAsync(string entityType, int entityId, string action, string? fieldName, string? oldValue, string? newValue, int userId, string? ipAddress = null, string? userAgent = null);
    Task<Result<List<object>>> GetAuditLogsAsync(string entityType, int entityId);
}

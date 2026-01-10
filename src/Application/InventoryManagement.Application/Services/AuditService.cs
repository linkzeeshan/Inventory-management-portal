using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Common;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Interfaces;

namespace InventoryManagement.Application.Services;

public class AuditService : IAuditService
{
    private readonly IUnitOfWork _unitOfWork;

    public AuditService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task LogAsync(string entityType, int entityId, string action, string? fieldName, string? oldValue, string? newValue, int userId, string? ipAddress = null, string? userAgent = null)
    {
        var auditLog = new AuditLog
        {
            EntityType = entityType,
            EntityId = entityId,
            Action = action,
            FieldName = fieldName,
            OldValue = oldValue,
            NewValue = newValue,
            ChangedBy = userId,
            IPAddress = ipAddress,
            UserAgent = userAgent
        };

        await _unitOfWork.AuditLogs.AddAsync(auditLog);
        await _unitOfWork.SaveChangesAsync();
    }

    public async Task<Result<List<object>>> GetAuditLogsAsync(string entityType, int entityId)
    {
        var logs = await _unitOfWork.AuditLogs.FindAsync(a => a.EntityType == entityType && a.EntityId == entityId);
        var logsList = logs.OrderByDescending(a => a.ChangedAt).ToList();

        // Note: User lookups removed - use UserManager<ApplicationUser> in controller if needed
        var result = logsList.Select(log => new
        {
            log.Id,
            log.Action,
            log.FieldName,
            log.OldValue,
            log.NewValue,
            log.ChangedAt,
            ChangedBy = log.ChangedBy?.ToString() ?? "System",
            log.IPAddress
        }).Cast<object>().ToList();

        return Result<List<object>>.Success(result);
    }
}

namespace InventoryManagement.Domain.Entities;

public class AuditLog : BaseEntity
{
    public string EntityType { get; set; } = string.Empty;
    public int EntityId { get; set; }
    public string Action { get; set; } = string.Empty;
    public string? FieldName { get; set; }
    public string? OldValue { get; set; }
    public string? NewValue { get; set; }
    public DateTime ChangedAt { get; set; } = DateTime.UtcNow;
    public int? ChangedBy { get; set; }
    public string? IPAddress { get; set; }
    public string? UserAgent { get; set; }

    // Navigation properties
    public virtual ApplicationUser? ChangedByUser { get; set; }
}

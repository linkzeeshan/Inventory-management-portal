using Microsoft.AspNetCore.Identity;
using InventoryManagement.Domain.Enums;

namespace InventoryManagement.Domain.Entities;

public class ApplicationUser : IdentityUser<int>
{
    public string? FullName { get; set; }
    public UserRole Role { get; set; }
    public string? Department { get; set; }
    public bool IsActive { get; set; } = true;
    
    // Audit fields
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
    public int? CreatedBy { get; set; }
    public int? UpdatedBy { get; set; }
    public bool IsDeleted { get; set; }
}

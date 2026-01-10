namespace InventoryManagement.Application.DTOs.Auth;

public class RoleDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int? UserCount { get; set; }
    public DateTime? CreatedOn { get; set; }
}

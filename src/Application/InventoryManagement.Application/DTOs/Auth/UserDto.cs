namespace InventoryManagement.Application.DTOs.Auth;

public class UserDto
{
    public int Id { get; set; }
    public string Username { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? FullName { get; set; }
    public string? FirstName { get; set; }
    public string? LastName { get; set; }
    public string Role { get; set; } = string.Empty;
    public List<string> Roles { get; set; } = new();
    public string? Department { get; set; }
    public bool IsActive { get; set; }
    public bool IsLocked { get; set; }
    public string? PhoneNumber { get; set; }
    public DateTime? CreatedOn { get; set; }
    public DateTime? LastLogin { get; set; }
}

using InventoryManagement.Application.DTOs.Auth;
using InventoryManagement.Domain.Common;

namespace InventoryManagement.Application.Interfaces;

public interface IAuthService
{
    Task<Result<LoginResponse>> LoginAsync(LoginRequest request);
    Task<Result<UserDto>> GetCurrentUserAsync(int userId);
    Task<Result<UserDto>> CreateUserAsync(string username, string email, string password, string role, string? fullName = null);
}

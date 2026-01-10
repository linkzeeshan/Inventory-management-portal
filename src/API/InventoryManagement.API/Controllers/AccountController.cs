using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using InventoryManagement.Application.DTOs.Auth;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Enums;
using InventoryManagement.Infrastructure.Services;

namespace InventoryManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AccountController : ControllerBase
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly SignInManager<ApplicationUser> _signInManager;
    private readonly RoleManager<ApplicationRole> _roleManager;
    private readonly JwtTokenService _tokenService;

    public AccountController(
        UserManager<ApplicationUser> userManager,
        SignInManager<ApplicationUser> signInManager,
        RoleManager<ApplicationRole> roleManager,
        JwtTokenService tokenService)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _roleManager = roleManager;
        _tokenService = tokenService;
    }

    [HttpPost("login")]
    public async Task<ActionResult<ApiResponse<LoginResponse>>> Login([FromBody] LoginRequest request)
    {
        var user = await _userManager.FindByNameAsync(request.Username);
        if (user == null || !user.IsActive)
            return Unauthorized(ApiResponse<LoginResponse>.ErrorResponse("Invalid username or password"));

        var result = await _signInManager.CheckPasswordSignInAsync(user, request.Password, lockoutOnFailure: true);
        
        //if (!result.Succeeded)
        //{
        //    if (result.IsLockedOut)
        //        return Unauthorized(ApiResponse<LoginResponse>.ErrorResponse("Account is locked out"));
            
        //    return Unauthorized(ApiResponse<LoginResponse>.ErrorResponse("Invalid username or password"));
        //}

        // Get user roles from Identity
        var roles = await _userManager.GetRolesAsync(user);
        
        // Generate JWT token with roles
        var token = _tokenService.GenerateToken(user, roles);
        var expiresAt = _tokenService.GetTokenExpiration();

        var userDto = new UserDto
        {
            Id = user.Id,
            Username = user.UserName!,
            Email = user.Email!,
            FullName = user.FullName,
            Role = roles.FirstOrDefault() ?? "User",
            Department = user.Department,
            IsActive = user.IsActive
        };

        var response = new LoginResponse
        {
            Token = token,
            User = userDto,
            ExpiresAt = expiresAt
        };

        return Ok(ApiResponse<LoginResponse>.SuccessResponse(response));
    }

    [HttpPost("register")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ApiResponse<UserDto>>> Register([FromBody] RegisterRequest request)
    {
        // Check if username exists
        var existingUser = await _userManager.FindByNameAsync(request.Username);
        if (existingUser != null)
            return BadRequest(ApiResponse<UserDto>.ErrorResponse("Username already exists"));

        // Check if email exists
        var existingEmail = await _userManager.FindByEmailAsync(request.Email);
        if (existingEmail != null)
            return BadRequest(ApiResponse<UserDto>.ErrorResponse("Email already exists"));

        // Parse role
        if (!Enum.TryParse<UserRole>(request.Role, out var userRole))
            return BadRequest(ApiResponse<UserDto>.ErrorResponse("Invalid role"));

        // Create user
        var user = new ApplicationUser
        {
            UserName = request.Username,
            Email = request.Email,
            FullName = request.FullName,
            Role = userRole,
            Department = request.Department,
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };

        var result = await _userManager.CreateAsync(user, request.Password);
        
        if (!result.Succeeded)
        {
            var errors = string.Join(", ", result.Errors.Select(e => e.Description));
            return BadRequest(ApiResponse<UserDto>.ErrorResponse($"Failed to create user: {errors}"));
        }

        // Ensure role exists
        if (!await _roleManager.RoleExistsAsync(request.Role))
        {
            await _roleManager.CreateAsync(new ApplicationRole 
            { 
                Name = request.Role,
                CreatedAt = DateTime.UtcNow,
                IsActive = true
            });
        }

        // Add user to role
        await _userManager.AddToRoleAsync(user, request.Role);

        var userDto = new UserDto
        {
            Id = user.Id,
            Username = user.UserName,
            Email = user.Email,
            FullName = user.FullName,
            Role = user.Role.ToString(),
            Department = user.Department,
            IsActive = user.IsActive
        };

        return Ok(ApiResponse<UserDto>.SuccessResponse(userDto));
    }

    [HttpGet("me")]
    [Authorize]
    public async Task<ActionResult<ApiResponse<UserDto>>> GetCurrentUser()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        if (string.IsNullOrEmpty(userIdClaim) || !int.TryParse(userIdClaim, out var userId))
            return Unauthorized(ApiResponse<UserDto>.ErrorResponse("Invalid token"));

        var user = await _userManager.FindByIdAsync(userId.ToString());
        if (user == null)
            return NotFound(ApiResponse<UserDto>.ErrorResponse("User not found"));

        var userDto = new UserDto
        {
            Id = user.Id,
            Username = user.UserName!,
            Email = user.Email!,
            FullName = user.FullName,
            Role = user.Role.ToString(),
            Department = user.Department,
            IsActive = user.IsActive
        };

        return Ok(ApiResponse<UserDto>.SuccessResponse(userDto));
    }

    [HttpPost("change-password")]
    [Authorize]
    public async Task<ActionResult<ApiResponse<object>>> ChangePassword([FromBody] ChangePasswordRequest request)
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        if (string.IsNullOrEmpty(userIdClaim) || !int.TryParse(userIdClaim, out var userId))
            return Unauthorized(ApiResponse<object>.ErrorResponse("Invalid token"));

        var user = await _userManager.FindByIdAsync(userId.ToString());
        if (user == null)
            return NotFound(ApiResponse<object>.ErrorResponse("User not found"));

        var result = await _userManager.ChangePasswordAsync(user, request.CurrentPassword, request.NewPassword);
        
        if (!result.Succeeded)
        {
            var errors = string.Join(", ", result.Errors.Select(e => e.Description));
            return BadRequest(ApiResponse<object>.ErrorResponse($"Failed to change password: {errors}"));
        }

        return Ok(ApiResponse<object>.SuccessResponse(new { }, "Password changed successfully"));
    }

    [HttpGet("roles")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ApiResponse<List<RoleDto>>>> GetAllRoles()
    {
        var roles = _roleManager.Roles.ToList();
        var roleDtos = roles.Select(r => new RoleDto
        {
            Id = r.Id,
            Name = r.Name!
        }).ToList();

        return Ok(ApiResponse<List<RoleDto>>.SuccessResponse(roleDtos));
    }

    [HttpGet("users")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<PagedResponse<UserDto>>> GetAllUsers(
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 50,
        [FromQuery] string? search = null,
        [FromQuery] bool? isActive = null,
        [FromQuery] bool? isLocked = null,
        [FromQuery] string? department = null,
        [FromQuery] string? roles = null)
    {
        var query = _userManager.Users.Where(u => !u.IsDeleted);
        
        // Apply filters
        if (!string.IsNullOrEmpty(search))
        {
            query = query.Where(u => 
                u.UserName!.Contains(search) || 
                u.Email!.Contains(search) ||
                (u.FullName != null && u.FullName.Contains(search)));
        }
        
        if (isActive.HasValue)
        {
            query = query.Where(u => u.IsActive == isActive.Value);
        }
        
        if (isLocked.HasValue)
        {
            query = query.Where(u => u.LockoutEnd != null && u.LockoutEnd > DateTimeOffset.UtcNow);
        }
        
        if (!string.IsNullOrEmpty(department))
        {
            query = query.Where(u => u.Department == department);
        }
        
        var totalCount = query.Count();
        
        var users = query
            .OrderBy(u => u.UserName)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToList();
        
        var userDtos = new List<UserDto>();
        foreach (var u in users)
        {
            var userRoles = await _userManager.GetRolesAsync(u);
            userDtos.Add(new UserDto
            {
                Id = u.Id,
                Username = u.UserName!,
                Email = u.Email!,
                FullName = u.FullName,
                Role = userRoles.FirstOrDefault() ?? "User",
                Department = u.Department,
                IsActive = u.IsActive,
                Roles = userRoles.ToList(),
                IsLocked = u.LockoutEnd != null && u.LockoutEnd > DateTimeOffset.UtcNow,
                PhoneNumber = u.PhoneNumber,
                CreatedOn = u.CreatedAt,
                LastLogin = null // Add if you track last login
            });
        }

        return Ok(new PagedResponse<UserDto>
        {
            Items = userDtos,
            Total = totalCount,
            Page = page,
            PageSize = pageSize
        });
    }

    [HttpPut("users/{id}/toggle-status")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ApiResponse<UserDto>>> ToggleUserStatus(int id)
    {
        var user = await _userManager.FindByIdAsync(id.ToString());
        if (user == null)
            return NotFound(ApiResponse<UserDto>.ErrorResponse("User not found"));

        user.IsActive = !user.IsActive;
        user.UpdatedAt = DateTime.UtcNow;
        
        var result = await _userManager.UpdateAsync(user);
        
        if (!result.Succeeded)
        {
            var errors = string.Join(", ", result.Errors.Select(e => e.Description));
            return BadRequest(ApiResponse<UserDto>.ErrorResponse($"Failed to update user: {errors}"));
        }

        var userDto = new UserDto
        {
            Id = user.Id,
            Username = user.UserName!,
            Email = user.Email!,
            FullName = user.FullName,
            Role = user.Role.ToString(),
            Department = user.Department,
            IsActive = user.IsActive
        };

        return Ok(ApiResponse<UserDto>.SuccessResponse(userDto));
    }
}

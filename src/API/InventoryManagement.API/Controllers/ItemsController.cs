using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InventoryManagement.Domain.Entities.MasterData;
using InventoryManagement.Infrastructure.Data;
using InventoryManagement.API.Models;

namespace InventoryManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ItemsController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly ILogger<ItemsController> _logger;

    public ItemsController(AppDbContext context, ILogger<ItemsController> logger)
    {
        _context = context;
        _logger = logger;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResponse<ItemDto>>> GetItems([FromQuery] MasterDataFilterRequest filter)
    {
        try
        {
            var query = _context.Items.AsQueryable();

            if (!string.IsNullOrEmpty(filter.Search))
            {
                query = query.Where(i => i.Name.Contains(filter.Search) || 
                                        i.Code.Contains(filter.Search));
            }

            var totalCount = await query.CountAsync();

            var items = await query
                .OrderBy(i => i.Name)
                .Skip((filter.Page - 1) * filter.PageSize)
                .Take(filter.PageSize)
                .Select(i => new ItemDto
                {
                    Id = i.Id,
                    Name = i.Name,
                    Code = i.Code,
                    Category = i.Category,
                    Unit = i.Unit,
                    HSNCode = i.HSNCode,
                    Description = i.Description,
                    IsActive = i.IsActive
                })
                .ToListAsync();

            return Ok(new PagedResponse<ItemDto>
            {
                Items = items,
                Total = totalCount,
                Page = filter.Page,
                PageSize = filter.PageSize
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting items");
            return StatusCode(500, new { message = "An error occurred while fetching items" });
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ItemDto>> GetItem(int id)
    {
        try
        {
            var item = await _context.Items.FindAsync(id);
            
            if (item == null)
                return NotFound(new { message = "Item not found" });

            return Ok(new ItemDto
            {
                Id = item.Id,
                Name = item.Name,
                Code = item.Code,
                Category = item.Category,
                Unit = item.Unit,
                HSNCode = item.HSNCode,
                Description = item.Description,
                IsActive = item.IsActive
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting item");
            return StatusCode(500, new { message = "An error occurred" });
        }
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ItemDto>> CreateItem([FromBody] CreateItemRequest request)
    {
        try
        {
            var item = new Item
            {
                Name = request.Name,
                Code = request.Code,
                Description = request.Description,
                Unit = request.Unit,
                IsActive = true,
                CreatedAt = DateTime.UtcNow,
                CreatedBy = GetUserId()
            };

            _context.Items.Add(item);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetItem), new { id = item.Id }, new ItemDto
            {
                Id = item.Id,
                Name = item.Name,
                Code = item.Code,
                Category = item.Category,
                Unit = item.Unit,
                HSNCode = item.HSNCode,
                Description = item.Description,
                IsActive = item.IsActive
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error creating item");
            return StatusCode(500, new { message = "An error occurred while creating item" });
        }
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ItemDto>> UpdateItem(int id, [FromBody] CreateItemRequest request)
    {
        try
        {
            var item = await _context.Items.FindAsync(id);
            
            if (item == null)
                return NotFound(new { message = "Item not found" });

            item.Name = request.Name;
            item.Code = request.Code;
            item.Category = request.Category;
            item.Unit = request.Unit;
            item.HSNCode = request.HSNCode;
            item.Description = request.Description;
            item.UpdatedAt = DateTime.UtcNow;
            item.UpdatedBy = GetUserId();

            await _context.SaveChangesAsync();

            return Ok(new ItemDto
            {
                Id = item.Id,
                Name = item.Name,
                Code = item.Code,
                Category = item.Category,
                Unit = item.Unit,
                HSNCode = item.HSNCode,
                Description = item.Description,
                IsActive = item.IsActive
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating item");
            return StatusCode(500, new { message = "An error occurred while updating item" });
        }
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult> DeleteItem(int id)
    {
        try
        {
            var item = await _context.Items.FindAsync(id);
            
            if (item == null)
                return NotFound(new { message = "Item not found" });

            item.IsDeleted = true;
            item.DeletedAt = DateTime.UtcNow;
            item.DeletedBy = GetUserId();

            await _context.SaveChangesAsync();

            return Ok(new { message = "Item deleted successfully" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting item");
            return StatusCode(500, new { message = "An error occurred while deleting item" });
        }
    }

    private int GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        return int.Parse(userIdClaim ?? "0");
    }
}

// DTOs
public class ItemDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string Unit { get; set; } = string.Empty;
    public string? HSNCode { get; set; }
    public string? Description { get; set; }
    public bool IsActive { get; set; }
}

public class CreateItemRequest
{
    public string Name { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string Unit { get; set; } = string.Empty;
    public string? HSNCode { get; set; }
    public string? Description { get; set; }
}

public class MasterDataFilterRequest
{
    public string? Search { get; set; }
    public bool? IsActive { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 20;
    public string? SortBy { get; set; }
    public string? SortOrder { get; set; }
}

public class PagedResponse<T>
{
    public List<T> Items { get; set; } = new();
    public int Total { get; set; }
    public int Page { get; set; }
    public int PageSize { get; set; }
    public int TotalPages => (int)Math.Ceiling((double)Total / PageSize);
}

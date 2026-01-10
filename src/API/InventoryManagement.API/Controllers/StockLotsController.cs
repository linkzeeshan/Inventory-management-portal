using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using InventoryManagement.Application.DTOs.Stock;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Application.Interfaces;

namespace InventoryManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class StockLotsController : ControllerBase
{
    private readonly IStockService _stockService;

    public StockLotsController(IStockService stockService)
    {
        _stockService = stockService;
    }

    [HttpGet]
    public async Task<ActionResult<ApiResponse<PagedResult<StockLotDto>>>> GetStockLots([FromQuery] StockFilterRequest filter)
    {
        var result = await _stockService.GetStockLotsAsync(filter);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<PagedResult<StockLotDto>>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<PagedResult<StockLotDto>>.SuccessResponse(result.Data!));
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ApiResponse<StockLotDto>>> GetStockLot(int id)
    {
        var result = await _stockService.GetStockLotByIdAsync(id);
        
        if (!result.IsSuccess)
            return NotFound(ApiResponse<StockLotDto>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<StockLotDto>.SuccessResponse(result.Data!));
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Operations")]
    public async Task<ActionResult<ApiResponse<StockLotDto>>> CreateStockLot([FromBody] CreateStockLotRequest request)
    {
        var userId = GetUserId();
        var result = await _stockService.CreateStockLotAsync(request, userId);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<StockLotDto>.ErrorResponse(result.Message!));

        return CreatedAtAction(nameof(GetStockLot), new { id = result.Data!.Id }, 
            ApiResponse<StockLotDto>.SuccessResponse(result.Data));
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin,Operations")]
    public async Task<ActionResult<ApiResponse<StockLotDto>>> UpdateStockLot(int id, [FromBody] CreateStockLotRequest request)
    {
        var userId = GetUserId();
        var result = await _stockService.UpdateStockLotAsync(id, request, userId);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<StockLotDto>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<StockLotDto>.SuccessResponse(result.Data!));
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ApiResponse<object>>> DeleteStockLot(int id)
    {
        var userId = GetUserId();
        var result = await _stockService.DeleteStockLotAsync(id, userId);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<object>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<object>.SuccessResponse(null, result.Message));
    }

    [HttpGet("{id}/movements")]
    public async Task<ActionResult<ApiResponse<List<StockMovementDto>>>> GetMovements(int id)
    {
        var result = await _stockService.GetStockMovementsAsync(id);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<List<StockMovementDto>>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<List<StockMovementDto>>.SuccessResponse(result.Data!));
    }

    [HttpGet("{id}/in-hand")]
    public async Task<ActionResult<ApiResponse<decimal>>> GetInHand(int id)
    {
        var result = await _stockService.GetInHandQuantityAsync(id);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<decimal>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<decimal>.SuccessResponse(result.Data));
    }

    private int GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        return int.Parse(userIdClaim!);
    }
}

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using InventoryManagement.Application.DTOs.DeliveryOrder;
using InventoryManagement.Application.DTOs.Common;
using InventoryManagement.Application.Interfaces;

namespace InventoryManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DeliveryOrdersController : ControllerBase
{
    private readonly IDeliveryOrderService _deliveryOrderService;

    public DeliveryOrdersController(IDeliveryOrderService deliveryOrderService)
    {
        _deliveryOrderService = deliveryOrderService;
    }

    [HttpGet]
    public async Task<ActionResult<ApiResponse<PagedResult<DeliveryOrderDto>>>> GetDeliveryOrders([FromQuery] DOFilterRequest filter)
    {
        var result = await _deliveryOrderService.GetDeliveryOrdersAsync(filter);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<PagedResult<DeliveryOrderDto>>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<PagedResult<DeliveryOrderDto>>.SuccessResponse(result.Data!));
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ApiResponse<DeliveryOrderDto>>> GetDeliveryOrder(int id)
    {
        var result = await _deliveryOrderService.GetDeliveryOrderByIdAsync(id);
        
        if (!result.IsSuccess)
            return NotFound(ApiResponse<DeliveryOrderDto>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<DeliveryOrderDto>.SuccessResponse(result.Data!));
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Operations")]
    public async Task<ActionResult<ApiResponse<DeliveryOrderDto>>> CreateDeliveryOrder([FromBody] CreateDORequest request)
    {
        var userId = GetUserId();
        var result = await _deliveryOrderService.CreateDeliveryOrderAsync(request, userId);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<DeliveryOrderDto>.ErrorResponse(result.Message!));

        return CreatedAtAction(nameof(GetDeliveryOrder), new { id = result.Data!.Id }, 
            ApiResponse<DeliveryOrderDto>.SuccessResponse(result.Data));
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin,Operations")]
    public async Task<ActionResult<ApiResponse<DeliveryOrderDto>>> UpdateDeliveryOrder(int id, [FromBody] CreateDORequest request)
    {
        var userId = GetUserId();
        var result = await _deliveryOrderService.UpdateDeliveryOrderAsync(id, request, userId);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<DeliveryOrderDto>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<DeliveryOrderDto>.SuccessResponse(result.Data!));
    }

    [HttpPost("{id}/cancel")]
    [Authorize(Roles = "Admin,Operations")]
    public async Task<ActionResult<ApiResponse<object>>> CancelDeliveryOrder(int id)
    {
        var userId = GetUserId();
        var result = await _deliveryOrderService.CancelDeliveryOrderAsync(id, userId);
        
        if (!result.IsSuccess)
            return BadRequest(ApiResponse<object>.ErrorResponse(result.Message!));

        return Ok(ApiResponse<object>.SuccessResponse(new { }, result.Message));
    }

    [HttpGet("stock/{stockLotId}/available")]
    public async Task<ActionResult<ApiResponse<decimal>>> GetAvailableStock(int stockLotId)
    {
        var result = await _deliveryOrderService.GetAvailableStockAsync(stockLotId);
        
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

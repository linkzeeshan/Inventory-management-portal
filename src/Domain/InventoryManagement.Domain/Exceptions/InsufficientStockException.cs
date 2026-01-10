namespace InventoryManagement.Domain.Exceptions;

public class InsufficientStockException : DomainException
{
    public int StockLotId { get; }
    public decimal RequestedQuantity { get; }
    public decimal AvailableQuantity { get; }

    public InsufficientStockException(int stockLotId, decimal requestedQuantity, decimal availableQuantity)
        : base($"Insufficient stock in lot {stockLotId}. Requested: {requestedQuantity}, Available: {availableQuantity}")
    {
        StockLotId = stockLotId;
        RequestedQuantity = requestedQuantity;
        AvailableQuantity = availableQuantity;
    }
}

namespace InventoryManagement.Domain.Entities.MasterData;

public class ShippingLine : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string? Code { get; set; }
    public bool IsActive { get; set; } = true;
}

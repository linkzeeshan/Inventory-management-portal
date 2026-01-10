namespace InventoryManagement.Domain.Entities.MasterData;

public class Item : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string? Code { get; set; }
    public string? Description { get; set; }
    public string? Unit { get; set; } // KG, MT, Bags, etc.
    public bool IsActive { get; set; } = true;
}

namespace InventoryManagement.Domain.Entities.MasterData;

public class Godown : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string? Code { get; set; }
    public string? Location { get; set; }
    public decimal? Capacity { get; set; }
    public bool IsActive { get; set; } = true;
}

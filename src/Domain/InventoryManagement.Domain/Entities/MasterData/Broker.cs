namespace InventoryManagement.Domain.Entities.MasterData;

public class Broker : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string? Code { get; set; }
    public string? Phone { get; set; }
    public decimal? CommissionRate { get; set; }
    public bool IsActive { get; set; } = true;
}

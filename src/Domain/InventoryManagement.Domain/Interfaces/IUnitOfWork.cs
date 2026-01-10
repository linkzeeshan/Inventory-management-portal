using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Entities.MasterData;

namespace InventoryManagement.Domain.Interfaces;

public interface IUnitOfWork : IDisposable
{
    // Core repositories (Users managed by Identity - use UserManager<ApplicationUser> instead)
    IRepository<Booking> Bookings { get; }
    IRepository<StockLot> StockLots { get; }
    IRepository<DeliveryOrder> DeliveryOrders { get; }
    IRepository<Invoice> Invoices { get; }
    IRepository<InvoiceItem> InvoiceItems { get; }
    IRepository<InvoiceCharge> InvoiceCharges { get; }
    IRepository<StockMovement> StockMovements { get; }
    IRepository<AuditLog> AuditLogs { get; }

    // Master data
    IRepository<Company> Companies { get; }
    IRepository<ShippingLine> ShippingLines { get; }
    IRepository<Country> Countries { get; }
    IRepository<Party> Parties { get; }
    IRepository<Agent> Agents { get; }
    IRepository<Bank> Banks { get; }
    IRepository<Godown> Godowns { get; }
    IRepository<Item> Items { get; }
    IRepository<Broker> Brokers { get; }
    IRepository<PackingType> PackingTypes { get; }

    Task<int> SaveChangesAsync();
    Task BeginTransactionAsync();
    Task CommitTransactionAsync();
    Task RollbackTransactionAsync();
}

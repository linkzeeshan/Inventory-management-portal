using Microsoft.EntityFrameworkCore.Storage;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Entities.MasterData;
using InventoryManagement.Domain.Interfaces;

namespace InventoryManagement.Infrastructure.Data.Repositories;

public class UnitOfWork : IUnitOfWork
{
    private readonly AppDbContext _context;
    private IDbContextTransaction? _transaction;

    // Core entities (Users managed by Identity)
    private IRepository<Booking>? _bookings;
    private IRepository<StockLot>? _stockLots;
    private IRepository<DeliveryOrder>? _deliveryOrders;
    private IRepository<Invoice>? _invoices;
    private IRepository<InvoiceItem>? _invoiceItems;
    private IRepository<InvoiceCharge>? _invoiceCharges;
    private IRepository<StockMovement>? _stockMovements;
    private IRepository<AuditLog>? _auditLogs;

    // Master data
    private IRepository<Company>? _companies;
    private IRepository<ShippingLine>? _shippingLines;
    private IRepository<Country>? _countries;
    private IRepository<Party>? _parties;
    private IRepository<Agent>? _agents;
    private IRepository<Bank>? _banks;
    private IRepository<Godown>? _godowns;
    private IRepository<Item>? _items;
    private IRepository<Broker>? _brokers;
    private IRepository<PackingType>? _packingTypes;

    public UnitOfWork(AppDbContext context)
    {
        _context = context;
    }

    // Core entities properties (Users managed by UserManager<ApplicationUser>)
    public IRepository<Booking> Bookings => _bookings ??= new Repository<Booking>(_context);
    public IRepository<StockLot> StockLots => _stockLots ??= new Repository<StockLot>(_context);
    public IRepository<DeliveryOrder> DeliveryOrders => _deliveryOrders ??= new Repository<DeliveryOrder>(_context);
    public IRepository<Invoice> Invoices => _invoices ??= new Repository<Invoice>(_context);
    public IRepository<InvoiceItem> InvoiceItems => _invoiceItems ??= new Repository<InvoiceItem>(_context);
    public IRepository<InvoiceCharge> InvoiceCharges => _invoiceCharges ??= new Repository<InvoiceCharge>(_context);
    public IRepository<StockMovement> StockMovements => _stockMovements ??= new Repository<StockMovement>(_context);
    public IRepository<AuditLog> AuditLogs => _auditLogs ??= new Repository<AuditLog>(_context);

    // Master data properties
    public IRepository<Company> Companies => _companies ??= new Repository<Company>(_context);
    public IRepository<ShippingLine> ShippingLines => _shippingLines ??= new Repository<ShippingLine>(_context);
    public IRepository<Country> Countries => _countries ??= new Repository<Country>(_context);
    public IRepository<Party> Parties => _parties ??= new Repository<Party>(_context);
    public IRepository<Agent> Agents => _agents ??= new Repository<Agent>(_context);
    public IRepository<Bank> Banks => _banks ??= new Repository<Bank>(_context);
    public IRepository<Godown> Godowns => _godowns ??= new Repository<Godown>(_context);
    public IRepository<Item> Items => _items ??= new Repository<Item>(_context);
    public IRepository<Broker> Brokers => _brokers ??= new Repository<Broker>(_context);
    public IRepository<PackingType> PackingTypes => _packingTypes ??= new Repository<PackingType>(_context);

    public async Task<int> SaveChangesAsync()
    {
        return await _context.SaveChangesAsync();
    }

    public async Task BeginTransactionAsync()
    {
        _transaction = await _context.Database.BeginTransactionAsync();
    }

    public async Task CommitTransactionAsync()
    {
        if (_transaction != null)
        {
            await _transaction.CommitAsync();
            await _transaction.DisposeAsync();
            _transaction = null;
        }
    }

    public async Task RollbackTransactionAsync()
    {
        if (_transaction != null)
        {
            await _transaction.RollbackAsync();
            await _transaction.DisposeAsync();
            _transaction = null;
        }
    }

    public void Dispose()
    {
        _transaction?.Dispose();
        _context.Dispose();
    }
}

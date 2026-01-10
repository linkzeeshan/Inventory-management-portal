using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Entities.MasterData;
using InventoryManagement.Infrastructure.Data.Configurations;

namespace InventoryManagement.Infrastructure.Data;

public class AppDbContext : IdentityDbContext<ApplicationUser, ApplicationRole, int>
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    // Core entities (Users managed by Identity)
    public DbSet<Booking> Bookings { get; set; }
    public DbSet<StockLot> StockLots { get; set; }
    public DbSet<DeliveryOrder> DeliveryOrders { get; set; }
    public DbSet<Invoice> Invoices { get; set; }
    public DbSet<InvoiceItem> InvoiceItems { get; set; }
    public DbSet<InvoiceCharge> InvoiceCharges { get; set; }
    public DbSet<StockMovement> StockMovements { get; set; }
    public DbSet<AuditLog> AuditLogs { get; set; }

    // Master data
    public DbSet<Company> Companies { get; set; }
    public DbSet<ShippingLine> ShippingLines { get; set; }
    public DbSet<Country> Countries { get; set; }
    public DbSet<Party> Parties { get; set; }
    public DbSet<Agent> Agents { get; set; }
    public DbSet<Bank> Banks { get; set; }
    public DbSet<Godown> Godowns { get; set; }
    public DbSet<Item> Items { get; set; }
    public DbSet<Broker> Brokers { get; set; }
    public DbSet<PackingType> PackingTypes { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Apply configurations
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);

        // Configure Identity tables
        modelBuilder.Entity<ApplicationUser>(entity =>
        {
            entity.ToTable("AspNetUsers");
        });

        modelBuilder.Entity<ApplicationRole>(entity =>
        {
            entity.ToTable("AspNetRoles");
        });

        modelBuilder.Entity<IdentityUserRole<int>>(entity =>
        {
            entity.ToTable("AspNetUserRoles");
        });

        modelBuilder.Entity<IdentityUserClaim<int>>(entity =>
        {
            entity.ToTable("AspNetUserClaims");
        });

        modelBuilder.Entity<IdentityUserLogin<int>>(entity =>
        {
            entity.ToTable("AspNetUserLogins");
        });

        modelBuilder.Entity<IdentityRoleClaim<int>>(entity =>
        {
            entity.ToTable("AspNetRoleClaims");
        });

        modelBuilder.Entity<IdentityUserToken<int>>(entity =>
        {
            entity.ToTable("AspNetUserTokens");
        });

        // Global query filters for soft delete
        modelBuilder.Entity<ApplicationUser>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<Booking>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<StockLot>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<DeliveryOrder>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<Invoice>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<Company>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<ShippingLine>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<Country>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<Party>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<Agent>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<Bank>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<Godown>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<Item>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<Broker>().HasQueryFilter(e => !e.IsDeleted);
        modelBuilder.Entity<PackingType>().HasQueryFilter(e => !e.IsDeleted);
    }
}

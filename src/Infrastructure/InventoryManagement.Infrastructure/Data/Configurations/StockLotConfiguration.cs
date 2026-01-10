using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using InventoryManagement.Domain.Entities;

namespace InventoryManagement.Infrastructure.Data.Configurations;

public class StockLotConfiguration : IEntityTypeConfiguration<StockLot>
{
    public void Configure(EntityTypeBuilder<StockLot> builder)
    {
        builder.ToTable("StockLots");

        builder.HasKey(s => s.Id);

        builder.Property(s => s.LotNumber)
            .IsRequired()
            .HasMaxLength(50);

        builder.HasIndex(s => s.LotNumber)
            .IsUnique()
            .HasFilter("[IsDeleted] = 0");

        builder.HasIndex(s => s.GodownId)
            .HasFilter("[IsDeleted] = 0");

        builder.HasIndex(s => s.ItemId)
            .HasFilter("[IsDeleted] = 0");

        builder.Property(s => s.InitialBalance).HasPrecision(18, 2);
        builder.Property(s => s.InitialWeight).HasPrecision(18, 2);
        builder.Property(s => s.Rate).HasPrecision(18, 2);
        builder.Property(s => s.RatePerKG).HasPrecision(18, 2);
        builder.Property(s => s.TotalAmount).HasPrecision(18, 2);

        // Relationships
        builder.HasOne(s => s.Booking)
            .WithMany(b => b.StockLots)
            .HasForeignKey(s => s.BookingId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(s => s.Godown)
            .WithMany()
            .HasForeignKey(s => s.GodownId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(s => s.Item)
            .WithMany()
            .HasForeignKey(s => s.ItemId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}

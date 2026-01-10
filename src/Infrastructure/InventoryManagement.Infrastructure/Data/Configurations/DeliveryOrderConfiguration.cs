using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using InventoryManagement.Domain.Entities;

namespace InventoryManagement.Infrastructure.Data.Configurations;

public class DeliveryOrderConfiguration : IEntityTypeConfiguration<DeliveryOrder>
{
    public void Configure(EntityTypeBuilder<DeliveryOrder> builder)
    {
        builder.ToTable("DeliveryOrders");

        builder.HasKey(d => d.Id);

        builder.Property(d => d.DONumber)
            .IsRequired()
            .HasMaxLength(50);

        builder.HasIndex(d => d.DONumber)
            .IsUnique()
            .HasFilter("[IsDeleted] = 0");

        builder.HasIndex(d => d.StockLotId)
            .HasFilter("[IsDeleted] = 0");

        builder.HasIndex(d => d.Status)
            .HasFilter("[IsDeleted] = 0");

        builder.HasIndex(d => d.ExpiryDate)
            .HasFilter("[IsDeleted] = 0");

        builder.Property(d => d.Status)
            .HasConversion<string>()
            .HasMaxLength(50);

        builder.Property(d => d.WeightOption)
            .HasConversion<string>()
            .HasMaxLength(50);

        builder.Property(d => d.Quantity).HasPrecision(18, 2);

        // Relationships
        builder.HasOne(d => d.Buyer)
            .WithMany()
            .HasForeignKey(d => d.BuyerId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(d => d.Item)
            .WithMany()
            .HasForeignKey(d => d.ItemId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(d => d.StockLot)
            .WithMany(s => s.DeliveryOrders)
            .HasForeignKey(d => d.StockLotId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(d => d.Broker)
            .WithMany()
            .HasForeignKey(d => d.BrokerId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(d => d.Godown)
            .WithMany()
            .HasForeignKey(d => d.GodownId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}

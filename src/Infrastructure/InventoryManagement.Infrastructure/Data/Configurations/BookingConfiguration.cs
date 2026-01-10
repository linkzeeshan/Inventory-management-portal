using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using InventoryManagement.Domain.Entities;

namespace InventoryManagement.Infrastructure.Data.Configurations;

public class BookingConfiguration : IEntityTypeConfiguration<Booking>
{
    public void Configure(EntityTypeBuilder<Booking> builder)
    {
        builder.ToTable("Bookings");

        builder.HasKey(b => b.Id);

        builder.Property(b => b.DocumentNumber)
            .IsRequired()
            .HasMaxLength(50);

        builder.HasIndex(b => b.DocumentNumber)
            .IsUnique()
            .HasFilter("[IsDeleted] = 0");

        builder.HasIndex(b => b.Status)
            .HasFilter("[IsDeleted] = 0");

        builder.HasIndex(b => b.CompanyId)
            .HasFilter("[IsDeleted] = 0");

        builder.HasIndex(b => b.PartyId)
            .HasFilter("[IsDeleted] = 0");

        builder.Property(b => b.Status)
            .HasConversion<string>()
            .HasMaxLength(50);

        builder.Property(b => b.Weight).HasPrecision(18, 2);
        builder.Property(b => b.Price).HasPrecision(18, 2);
        builder.Property(b => b.TotalAmount).HasPrecision(18, 2);
        builder.Property(b => b.Commission).HasPrecision(18, 2);
        builder.Property(b => b.DocWeight).HasPrecision(18, 2);
        builder.Property(b => b.DocPerTonAmount).HasPrecision(18, 2);
        builder.Property(b => b.DocTotalAmount).HasPrecision(18, 2);
        builder.Property(b => b.AdvanceAmount).HasPrecision(18, 2);
        builder.Property(b => b.AdvancePaid).HasPrecision(18, 2);
        builder.Property(b => b.RemainingAdvance).HasPrecision(18, 2);

        // Relationships
        builder.HasOne(b => b.Company)
            .WithMany()
            .HasForeignKey(b => b.CompanyId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(b => b.ShippingLine)
            .WithMany()
            .HasForeignKey(b => b.ShippingLineId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(b => b.Country)
            .WithMany()
            .HasForeignKey(b => b.CountryId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(b => b.Party)
            .WithMany()
            .HasForeignKey(b => b.PartyId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(b => b.Agent)
            .WithMany()
            .HasForeignKey(b => b.AgentId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(b => b.Bank)
            .WithMany()
            .HasForeignKey(b => b.BankId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}

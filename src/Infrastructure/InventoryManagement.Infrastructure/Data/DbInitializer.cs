using Microsoft.AspNetCore.Identity;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Entities.MasterData;
using InventoryManagement.Domain.Enums;

namespace InventoryManagement.Infrastructure.Data;

public static class DbInitializer
{
    public static async Task SeedAsync(AppDbContext context, UserManager<ApplicationUser> userManager, RoleManager<ApplicationRole> roleManager)
    {
        // Check if database is already seeded
        if (userManager.Users.Any())
            return;

        // Create roles
        var roles = new[] { "Admin", "Operations", "Finance", "Viewer" };
        foreach (var roleName in roles)
        {
            if (!await roleManager.RoleExistsAsync(roleName))
            {
                await roleManager.CreateAsync(new ApplicationRole
                {
                    Name = roleName,
                    Description = $"{roleName} role",
                    CreatedAt = DateTime.UtcNow,
                    IsActive = true
                });
            }
        }

        // Create default admin user
        var adminUser = new ApplicationUser
        {
            UserName = "admin",
            Email = "admin@inventory.com",
            FullName = "System Administrator",
            Role = UserRole.Admin,
            Department = "IT",
            IsActive = true,
            CreatedAt = DateTime.UtcNow,
            EmailConfirmed = true
        };

        var result = await userManager.CreateAsync(adminUser, "Admin@123");
        if (result.Succeeded)
        {
            await userManager.AddToRoleAsync(adminUser, "Admin");
        }

        // Seed master data - Companies
        var companies = new List<Company>
        {
            new Company { Name = "ABC Trading Co.", Code = "ABC", IsActive = true },
            new Company { Name = "XYZ Imports Ltd.", Code = "XYZ", IsActive = true }
        };
        context.Companies.AddRange(companies);

        // Seed master data - Shipping Lines
        var shippingLines = new List<ShippingLine>
        {
            new ShippingLine { Name = "Maersk Line", Code = "MAEU", IsActive = true },
            new ShippingLine { Name = "MSC", Code = "MSCU", IsActive = true },
            new ShippingLine { Name = "CMA CGM", Code = "CMDU", IsActive = true }
        };
        context.ShippingLines.AddRange(shippingLines);

        // Seed master data - Countries
        var countries = new List<Country>
        {
            new Country { Name = "China", Code = "CN", IsActive = true },
            new Country { Name = "India", Code = "IN", IsActive = true },
            new Country { Name = "USA", Code = "US", IsActive = true },
            new Country { Name = "UAE", Code = "AE", IsActive = true }
        };
        context.Countries.AddRange(countries);

        // Seed master data - Parties
        var parties = new List<Party>
        {
            new Party { Name = "Global Traders Inc.", Code = "GT001", ContactPerson = "John Doe", Phone = "+1234567890", IsActive = true },
            new Party { Name = "Metro Distributors", Code = "MD001", ContactPerson = "Jane Smith", Phone = "+9876543210", IsActive = true }
        };
        context.Parties.AddRange(parties);

        // Seed master data - Agents
        var agents = new List<Agent>
        {
            new Agent { Name = "Port Agent Services", Code = "PAS", ContactPerson = "Mike Johnson", Phone = "+1122334455", IsActive = true }
        };
        context.Agents.AddRange(agents);

        // Seed master data - Banks
        var banks = new List<Bank>
        {
            new Bank { Name = "National Bank", Code = "NB", Branch = "Main Branch", IsActive = true },
            new Bank { Name = "International Bank", Code = "IB", Branch = "Trade Finance", IsActive = true }
        };
        context.Banks.AddRange(banks);

        // Seed master data - Godowns
        var godowns = new List<Godown>
        {
            new Godown { Name = "Warehouse A", Code = "WH-A", Location = "Port Area", Capacity = 10000, IsActive = true },
            new Godown { Name = "Warehouse B", Code = "WH-B", Location = "Industrial Zone", Capacity = 15000, IsActive = true }
        };
        context.Godowns.AddRange(godowns);

        // Seed master data - Items
        var items = new List<Item>
        {
            new Item { Name = "Rice", Code = "RICE", Description = "Basmati Rice", Unit = "KG", IsActive = true },
            new Item { Name = "Wheat", Code = "WHEAT", Description = "Premium Wheat", Unit = "KG", IsActive = true },
            new Item { Name = "Sugar", Code = "SUGAR", Description = "Refined Sugar", Unit = "KG", IsActive = true }
        };
        context.Items.AddRange(items);

        // Seed master data - Brokers
        var brokers = new List<Broker>
        {
            new Broker { Name = "Trade Broker Co.", Code = "TB001", Phone = "+1231231234", CommissionRate = 2.5m, IsActive = true }
        };
        context.Brokers.AddRange(brokers);

        // Seed master data - Packing Types
        var packingTypes = new List<PackingType>
        {
            new PackingType { Name = "CTN", Description = "Carton", IsActive = true },
            new PackingType { Name = "Bag", Description = "Jute Bag", IsActive = true },
            new PackingType { Name = "Pallet", Description = "Wooden Pallet", IsActive = true }
        };
        context.PackingTypes.AddRange(packingTypes);

        await context.SaveChangesAsync();
    }
}

using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using ProductCrudApi.Models;

namespace ProductCrudApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Product> Products => Set<Product>();
    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<AdminUser>(entity =>
        {
            entity.HasIndex(u => u.Username).IsUnique();
        });

        modelBuilder.Entity<Product>(entity =>
        {
            entity.Property(p => p.Price).HasPrecision(18, 2);
        });
    }

    public static async Task SeedAsync(AppDbContext context)
    {
        if (!await context.AdminUsers.AnyAsync())
        {
            var hasher = new PasswordHasher<AdminUser>();
            var admin = new AdminUser { Username = "admin" };
            admin.PasswordHash = hasher.HashPassword(admin, "admin1234");
            context.AdminUsers.Add(admin);
            await context.SaveChangesAsync();
        }

        if (!await context.Products.AnyAsync())
        {
            context.Products.AddRange(
                new Product
                {
                    Name = "Studio Wireless Headphones",
                    Price = 149.99m,
                    ImageUrl = "/demo-images/headphones.svg",
                    Description = "Active noise-canceling over-ear wireless headphones with 40-hour battery life."
                },
                new Product
                {
                    Name = "Smart Fitness Watch",
                    Price = 199.50m,
                    ImageUrl = "/demo-images/smartwatch.svg",
                    Description = "AMOLED display, heart rate tracking, GPS, and 7-day battery."
                },
                new Product
                {
                    Name = "Mechanical Pro Keyboard",
                    Price = 119.00m,
                    ImageUrl = "/demo-images/keyboard.svg",
                    Description = "Compact 75% hot-swappable mechanical keyboard with tactile switches."
                },
                new Product
                {
                    Name = "Minimalist Desk Lamp",
                    Price = 64.99m,
                    ImageUrl = "/demo-images/lamp.svg",
                    Description = "Adjustable LED architectural desk lamp with warm-to-cool dimming."
                }
            );
            await context.SaveChangesAsync();
        }
    }
}

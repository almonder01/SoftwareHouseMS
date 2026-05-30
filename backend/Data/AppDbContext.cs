using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Client> Clients { get; set; }
    public DbSet<Project> Projects { get; set; }
    public DbSet<Developer> Developers { get; set; }
    public DbSet<ProjectAssignment> ProjectAssignments { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Client
        modelBuilder.Entity<Client>(entity =>
        {
            entity.HasKey(c => c.ClientID);
            entity.Property(c => c.Name).IsRequired().HasMaxLength(50);
            entity.Property(c => c.Email).IsRequired().HasMaxLength(50);
            entity.Property(c => c.Phone).IsRequired().HasMaxLength(30);
            entity.Property(c => c.Company).IsRequired().HasMaxLength(50);
        });

        // Project
        modelBuilder.Entity<Project>(entity =>
        {
            entity.HasKey(p => p.ProjectID);
            entity.Property(p => p.Name).IsRequired().HasMaxLength(50);
            entity.Property(p => p.Description).IsRequired().HasMaxLength(500);
            entity.Property(p => p.Status).IsRequired().HasDefaultValue("Planning");
            entity.Property(p => p.Priority).IsRequired().HasDefaultValue("Medium");

            entity.ToTable(t => t.HasCheckConstraint(
                "CK_Project_Status",
                "Status IN ('Planning', 'InProgress', 'OnHold', 'Completed')"
            ));

            entity.ToTable(t => t.HasCheckConstraint(
                "CK_Project_Priority",
                "Priority IN ('Low', 'Medium', 'High', 'Critical')"
            ));

            entity.HasOne(p => p.Client)
                  .WithMany(c => c.Projects)
                  .HasForeignKey(p => p.ClientID)
                  .OnDelete(DeleteBehavior.Cascade);
        });

        // Developer
        modelBuilder.Entity<Developer>(entity =>
        {
            entity.HasKey(d => d.DeveloperID);
            entity.Property(d => d.Name).IsRequired().HasMaxLength(50);
            entity.Property(d => d.Email).IsRequired().HasMaxLength(50);
            entity.Property(d => d.Position).IsRequired().HasMaxLength(30);
        });

        // ProjectAssignment
        modelBuilder.Entity<ProjectAssignment>(entity =>
        {
            entity.HasKey(a => a.AssignmentID);
            entity.Property(a => a.Role).IsRequired().HasMaxLength(30);

            entity.HasOne(a => a.Project)
                  .WithMany(p => p.Assignments)
                  .HasForeignKey(a => a.ProjectID)
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(a => a.Developer)
                  .WithMany(d => d.Assignments)
                  .HasForeignKey(a => a.DeveloperID)
                  .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
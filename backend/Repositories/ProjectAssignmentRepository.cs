using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;
using backend.Repositories.Interfaces;

namespace backend.Repositories;

public class ProjectAssignmentRepository : IProjectAssignmentRepository
{
    private readonly AppDbContext _context;

    public ProjectAssignmentRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<ProjectAssignment>> GetAllAsync()
    {
        return await _context.ProjectAssignments
            .Include(a => a.Project)
            .Include(a => a.Developer)
            .ToListAsync();
    }

    public async Task<ProjectAssignment?> GetByIdAsync(int id)
    {
        return await _context.ProjectAssignments
            .Include(a => a.Project)
            .Include(a => a.Developer)
            .FirstOrDefaultAsync(a => a.AssignmentID == id);
    }

    public async Task<ProjectAssignment> CreateAsync(ProjectAssignment assignment)
    {
        _context.ProjectAssignments.Add(assignment);
        await _context.SaveChangesAsync();
        return assignment;
    }

    public async Task<ProjectAssignment?> UpdateAsync(int id, ProjectAssignment assignment)
    {
        var existing = await _context.ProjectAssignments.FindAsync(id);
        if (existing == null) return null;

        existing.ProjectID = assignment.ProjectID;
        existing.DeveloperID = assignment.DeveloperID;
        existing.AssignedDate = assignment.AssignedDate;
        existing.Role = assignment.Role;

        await _context.SaveChangesAsync();
        return existing;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var assignment = await _context.ProjectAssignments.FindAsync(id);
        if (assignment == null) return false;

        _context.ProjectAssignments.Remove(assignment);
        await _context.SaveChangesAsync();
        return true;
    }
}
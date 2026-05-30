using backend.Models;

namespace backend.Repositories.Interfaces;

public interface IProjectAssignmentRepository
{
    Task<IEnumerable<ProjectAssignment>> GetAllAsync();
    Task<ProjectAssignment?> GetByIdAsync(int id);
    Task<ProjectAssignment> CreateAsync(ProjectAssignment assignment);
    Task<ProjectAssignment?> UpdateAsync(int id, ProjectAssignment assignment);
    Task<bool> DeleteAsync(int id);
}
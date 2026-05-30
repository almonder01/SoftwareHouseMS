using backend.DTOs;

namespace backend.Services.Interfaces;

public interface IProjectAssignmentService
{
    Task<IEnumerable<ProjectAssignmentDTO>> GetAllAsync();
    Task<ProjectAssignmentDTO?> GetByIdAsync(int id);
    Task<ProjectAssignmentDTO> CreateAsync(CreateProjectAssignmentDTO dto);
    Task<ProjectAssignmentDTO?> UpdateAsync(int id, CreateProjectAssignmentDTO dto);
    Task<bool> DeleteAsync(int id);
}
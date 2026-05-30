using backend.DTOs;

namespace backend.Services.Interfaces;

public interface IProjectService
{
    Task<IEnumerable<ProjectDTO>> GetAllAsync();
    Task<ProjectDTO?> GetByIdAsync(int id);
    Task<ProjectDTO> CreateAsync(CreateProjectDTO dto);
    Task<ProjectDTO?> UpdateAsync(int id, CreateProjectDTO dto);
    Task<bool> DeleteAsync(int id);
}
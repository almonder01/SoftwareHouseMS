using backend.DTOs;

namespace backend.Services.Interfaces;

public interface IDeveloperService
{
    Task<IEnumerable<DeveloperDTO>> GetAllAsync();
    Task<DeveloperDTO?> GetByIdAsync(int id);
    Task<DeveloperDTO> CreateAsync(CreateDeveloperDTO dto);
    Task<DeveloperDTO?> UpdateAsync(int id, CreateDeveloperDTO dto);
    Task<bool> DeleteAsync(int id);
}
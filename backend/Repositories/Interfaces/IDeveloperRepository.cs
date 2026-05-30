using backend.Models;

namespace backend.Repositories.Interfaces;

public interface IDeveloperRepository
{
    Task<IEnumerable<Developer>> GetAllAsync();
    Task<Developer?> GetByIdAsync(int id);
    Task<Developer> CreateAsync(Developer developer);
    Task<Developer?> UpdateAsync(int id, Developer developer);
    Task<bool> DeleteAsync(int id);
}
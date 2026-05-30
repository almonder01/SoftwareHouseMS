using backend.DTOs;
using backend.Models;
using backend.Repositories.Interfaces;
using backend.Services.Interfaces;

namespace backend.Services;

public class DeveloperService : IDeveloperService
{
    private readonly IDeveloperRepository _repository;

    public DeveloperService(IDeveloperRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<DeveloperDTO>> GetAllAsync()
    {
        var developers = await _repository.GetAllAsync();
        return developers.Select(d => new DeveloperDTO
        {
            DeveloperID = d.DeveloperID,
            Name = d.Name,
            Email = d.Email,
            Position = d.Position
        });
    }

    public async Task<DeveloperDTO?> GetByIdAsync(int id)
    {
        var developer = await _repository.GetByIdAsync(id);
        if (developer == null) return null;

        return new DeveloperDTO
        {
            DeveloperID = developer.DeveloperID,
            Name = developer.Name,
            Email = developer.Email,
            Position = developer.Position
        };
    }

    public async Task<DeveloperDTO> CreateAsync(CreateDeveloperDTO dto)
    {
        var developer = new Developer
        {
            Name = dto.Name,
            Email = dto.Email,
            Position = dto.Position
        };

        var created = await _repository.CreateAsync(developer);

        return new DeveloperDTO
        {
            DeveloperID = created.DeveloperID,
            Name = created.Name,
            Email = created.Email,
            Position = created.Position
        };
    }

    public async Task<DeveloperDTO?> UpdateAsync(int id, CreateDeveloperDTO dto)
    {
        var developer = new Developer
        {
            Name = dto.Name,
            Email = dto.Email,
            Position = dto.Position
        };

        var updated = await _repository.UpdateAsync(id, developer);
        if (updated == null) return null;

        return new DeveloperDTO
        {
            DeveloperID = updated.DeveloperID,
            Name = updated.Name,
            Email = updated.Email,
            Position = updated.Position
        };
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }
}
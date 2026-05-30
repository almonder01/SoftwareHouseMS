using backend.DTOs;
using backend.Models;
using backend.Repositories.Interfaces;
using backend.Services.Interfaces;

namespace backend.Services;

public class ProjectService : IProjectService
{
    private readonly IProjectRepository _repository;

    public ProjectService(IProjectRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<ProjectDTO>> GetAllAsync()
    {
        var projects = await _repository.GetAllAsync();
        return projects.Select(p => new ProjectDTO
        {
            ProjectID = p.ProjectID,
            Name = p.Name,
            Description = p.Description,
            StartDate = p.StartDate,
            Deadline = p.Deadline,
            Status = p.Status,
            Priority = p.Priority,
            ClientID = p.ClientID,
            ClientName = p.Client?.Name ?? string.Empty
        });
    }

    public async Task<ProjectDTO?> GetByIdAsync(int id)
    {
        var project = await _repository.GetByIdAsync(id);
        if (project == null) return null;

        return new ProjectDTO
        {
            ProjectID = project.ProjectID,
            Name = project.Name,
            Description = project.Description,
            StartDate = project.StartDate,
            Deadline = project.Deadline,
            Status = project.Status,
            Priority = project.Priority,
            ClientID = project.ClientID,
            ClientName = project.Client?.Name ?? string.Empty
        };
    }

    public async Task<ProjectDTO> CreateAsync(CreateProjectDTO dto)
    {
        var project = new Project
        {
            Name = dto.Name,
            Description = dto.Description,
            StartDate = dto.StartDate,
            Deadline = dto.Deadline,
            Status = dto.Status,
            Priority = dto.Priority,
            ClientID = dto.ClientID
        };

        var created = await _repository.CreateAsync(project);

        return new ProjectDTO
        {
            ProjectID = created.ProjectID,
            Name = created.Name,
            Description = created.Description,
            StartDate = created.StartDate,
            Deadline = created.Deadline,
            Status = created.Status,
            Priority = created.Priority,
            ClientID = created.ClientID
        };
    }

    public async Task<ProjectDTO?> UpdateAsync(int id, CreateProjectDTO dto)
    {
        var project = new Project
        {
            Name = dto.Name,
            Description = dto.Description,
            StartDate = dto.StartDate,
            Deadline = dto.Deadline,
            Status = dto.Status,
            Priority = dto.Priority,
            ClientID = dto.ClientID
        };

        var updated = await _repository.UpdateAsync(id, project);
        if (updated == null) return null;

        return new ProjectDTO
        {
            ProjectID = updated.ProjectID,
            Name = updated.Name,
            Description = updated.Description,
            StartDate = updated.StartDate,
            Deadline = updated.Deadline,
            Status = updated.Status,
            Priority = updated.Priority,
            ClientID = updated.ClientID
        };
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }
}
using backend.DTOs;
using backend.Models;
using backend.Repositories.Interfaces;
using backend.Services.Interfaces;

namespace backend.Services;

public class ProjectAssignmentService : IProjectAssignmentService
{
    private readonly IProjectAssignmentRepository _repository;

    public ProjectAssignmentService(IProjectAssignmentRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<ProjectAssignmentDTO>> GetAllAsync()
    {
        var assignments = await _repository.GetAllAsync();
        return assignments.Select(a => new ProjectAssignmentDTO
        {
            AssignmentID = a.AssignmentID,
            ProjectID = a.ProjectID,
            ProjectName = a.Project?.Name ?? string.Empty,
            DeveloperID = a.DeveloperID,
            DeveloperName = a.Developer?.Name ?? string.Empty,
            AssignedDate = a.AssignedDate,
            Role = a.Role
        });
    }

    public async Task<ProjectAssignmentDTO?> GetByIdAsync(int id)
    {
        var assignment = await _repository.GetByIdAsync(id);
        if (assignment == null) return null;

        return new ProjectAssignmentDTO
        {
            AssignmentID = assignment.AssignmentID,
            ProjectID = assignment.ProjectID,
            ProjectName = assignment.Project?.Name ?? string.Empty,
            DeveloperID = assignment.DeveloperID,
            DeveloperName = assignment.Developer?.Name ?? string.Empty,
            AssignedDate = assignment.AssignedDate,
            Role = assignment.Role
        };
    }

public async Task<ProjectAssignmentDTO> CreateAsync(CreateProjectAssignmentDTO dto)
{
    var existing = await _repository.GetAllAsync();
    var duplicate = existing.Any(a =>
        a.ProjectID == dto.ProjectID &&
        a.DeveloperID == dto.DeveloperID);

    if (duplicate)
        throw new InvalidOperationException(
            "This developer is already assigned to this project.");

    var assignment = new ProjectAssignment
    {
        ProjectID    = dto.ProjectID,
        DeveloperID  = dto.DeveloperID,
        AssignedDate = dto.AssignedDate,
        Role         = dto.Role
    };

    var created = await _repository.CreateAsync(assignment);

    return new ProjectAssignmentDTO
    {
        AssignmentID  = created.AssignmentID,
        ProjectID     = created.ProjectID,
        DeveloperID   = created.DeveloperID,
        AssignedDate  = created.AssignedDate,
        Role          = created.Role
    };
}

    public async Task<ProjectAssignmentDTO?> UpdateAsync(int id, CreateProjectAssignmentDTO dto)
    {
        var assignment = new ProjectAssignment
        {
            ProjectID = dto.ProjectID,
            DeveloperID = dto.DeveloperID,
            AssignedDate = dto.AssignedDate,
            Role = dto.Role
        };

        var updated = await _repository.UpdateAsync(id, assignment);
        if (updated == null) return null;

        return new ProjectAssignmentDTO
        {
            AssignmentID = updated.AssignmentID,
            ProjectID = updated.ProjectID,
            DeveloperID = updated.DeveloperID,
            AssignedDate = updated.AssignedDate,
            Role = updated.Role
        };
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }
}
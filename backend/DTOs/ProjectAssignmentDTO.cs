using System.ComponentModel.DataAnnotations;

namespace backend.DTOs;

public class ProjectAssignmentDTO
{
    public int AssignmentID { get; set; }
    public int ProjectID { get; set; }
    public string ProjectName { get; set; } = string.Empty;
    public int DeveloperID { get; set; }
    public string DeveloperName { get; set; } = string.Empty;
    public DateTime AssignedDate { get; set; }
    public string Role { get; set; } = string.Empty;
}

public class CreateProjectAssignmentDTO
{
    [Required(ErrorMessage = "ProjectID is required.")]
    public int ProjectID { get; set; }

    [Required(ErrorMessage = "DeveloperID is required.")]
    public int DeveloperID { get; set; }

    [Required(ErrorMessage = "Assigned date is required.")]
    public DateTime AssignedDate { get; set; }

    [Required(ErrorMessage = "Role is required.")]
    [MaxLength(30, ErrorMessage = "Role cannot exceed 30 characters.")]
    public string Role { get; set; } = string.Empty;

}
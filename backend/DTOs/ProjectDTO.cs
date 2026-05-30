using System.ComponentModel.DataAnnotations;


namespace backend.DTOs;

public class ProjectDTO
{
    public int ProjectID { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DateTime StartDate { get; set; }
    public DateTime Deadline { get; set; }
    public string Status { get; set; } = string.Empty;
    public string Priority { get; set; } = string.Empty;
    public int ClientID { get; set; }
    public string ClientName { get; set; } = string.Empty;
}

public class CreateProjectDTO
{
    [Required(ErrorMessage = "Name is required.")]
    [MaxLength(50, ErrorMessage = "Name cannot exceed 50 characters.")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Description is required.")]
    [MaxLength(500, ErrorMessage = "Description cannot exceed 500 characters.")]
    public string Description { get; set; } = string.Empty;

    [Required(ErrorMessage = "Start date is required.")]
    public DateTime StartDate { get; set; }

    [Required(ErrorMessage = "Deadline is required.")]
    public DateTime Deadline { get; set; }

    [Required(ErrorMessage = "Status is required.")]
    [RegularExpression("Planning|InProgress|OnHold|Completed",
        ErrorMessage = "Status must be: Planning, InProgress, OnHold, or Completed.")]
    public string Status { get; set; } = "Planning";

      [Required(ErrorMessage = "Priority is required.")]
    [RegularExpression("Low|Medium|High|Critical",
        ErrorMessage = "Priority must be: Low, Medium, High, or Critical.")]
    public string Priority { get; set; } = "Medium";

    [Required(ErrorMessage = "ClientID is required.")]
    public int ClientID { get; set; }
}
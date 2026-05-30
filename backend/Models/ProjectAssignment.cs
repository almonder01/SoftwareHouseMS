namespace backend.Models;

public class ProjectAssignment
{
    public int AssignmentID { get; set; }
    public int ProjectID { get; set; }
    public int DeveloperID { get; set; }
    public DateTime AssignedDate { get; set; }
    public string Role { get; set; } = string.Empty;

    public Project Project { get; set; } = null!;
    public Developer Developer { get; set; } = null!;
}
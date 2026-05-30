namespace backend.Models;

public class Developer
{
    public int DeveloperID { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Position { get; set; } = string.Empty;

    public ICollection<ProjectAssignment> Assignments { get; set; } = new List<ProjectAssignment>();
}
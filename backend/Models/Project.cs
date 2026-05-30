namespace backend.Models;

public class Project
{
    public int ProjectID { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DateTime StartDate { get; set; }
    public DateTime Deadline { get; set; }
    public string Status { get; set; } = "Planning";
    public string Priority { get; set; } = "Medium";

    public int ClientID { get; set; }
    public Client Client { get; set; } = null!;

    public ICollection<ProjectAssignment> Assignments { get; set; } = new List<ProjectAssignment>();
}
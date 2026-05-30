namespace backend.Models;

public class Client
{
    public int ClientID { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;

    public ICollection<Project> Projects { get; set; } = new List<Project>();
}
using System.ComponentModel.DataAnnotations;


namespace backend.DTOs;

public class DeveloperDTO
{
    public int DeveloperID { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Position { get; set; } = string.Empty;
}

public class CreateDeveloperDTO
{
    [Required(ErrorMessage = "Name is required.")]
    [MaxLength(50, ErrorMessage = "Name cannot exceed 50 characters.")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress(ErrorMessage = "Invalid email format.")]
    [MaxLength(50, ErrorMessage = "Email cannot exceed 50 characters.")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Position is required.")]
    [MaxLength(30, ErrorMessage = "Position cannot exceed 30 characters.")]
    public string Position { get; set; } = string.Empty;
}
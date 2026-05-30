using System.ComponentModel.DataAnnotations;

namespace backend.DTOs;

public class ClientDTO
{
    public int ClientID { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;
}

public class CreateClientDTO
{
    [Required(ErrorMessage = "Name is required.")]
    [MaxLength(50, ErrorMessage = "Name cannot exceed 50 characters.")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress(ErrorMessage = "Invalid email format.")]
    [MaxLength(50, ErrorMessage = "Email cannot exceed 50 characters.")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "Phone is required.")]
    [MaxLength(30, ErrorMessage = "Phone cannot exceed 30 characters.")]
    public string Phone { get; set; } = string.Empty;

    [Required(ErrorMessage = "Company is required.")]
    [MaxLength(50, ErrorMessage = "Company cannot exceed 50 characters.")]
    public string Company { get; set; } = string.Empty;
}
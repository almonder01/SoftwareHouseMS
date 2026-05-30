using backend.DTOs;

namespace backend.Services.Interfaces;

public interface IClientService
{
    Task<IEnumerable<ClientDTO>> GetAllAsync();
    Task<ClientDTO?> GetByIdAsync(int id);
    Task<ClientDTO> CreateAsync(CreateClientDTO dto);
    Task<ClientDTO?> UpdateAsync(int id, CreateClientDTO dto);
    Task<bool> DeleteAsync(int id);
}
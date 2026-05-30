using backend.DTOs;
using backend.Models;
using backend.Repositories.Interfaces;
using backend.Services.Interfaces;

namespace backend.Services;

public class ClientService : IClientService
{
    private readonly IClientRepository _repository;

    public ClientService(IClientRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<ClientDTO>> GetAllAsync()
    {
        var clients = await _repository.GetAllAsync();
        return clients.Select(c => new ClientDTO
        {
            ClientID = c.ClientID,
            Name = c.Name,
            Email = c.Email,
            Phone = c.Phone,
            Company = c.Company
        });
    }

    public async Task<ClientDTO?> GetByIdAsync(int id)
    {
        var client = await _repository.GetByIdAsync(id);
        if (client == null) return null;

        return new ClientDTO
        {
            ClientID = client.ClientID,
            Name = client.Name,
            Email = client.Email,
            Phone = client.Phone,
            Company = client.Company
        };
    }

    public async Task<ClientDTO> CreateAsync(CreateClientDTO dto)
    {
        var client = new Client
        {
            Name = dto.Name,
            Email = dto.Email,
            Phone = dto.Phone,
            Company = dto.Company
        };

        var created = await _repository.CreateAsync(client);

        return new ClientDTO
        {
            ClientID = created.ClientID,
            Name = created.Name,
            Email = created.Email,
            Phone = created.Phone,
            Company = created.Company
        };
    }

    public async Task<ClientDTO?> UpdateAsync(int id, CreateClientDTO dto)
    {
        var client = new Client
        {
            Name = dto.Name,
            Email = dto.Email,
            Phone = dto.Phone,
            Company = dto.Company
        };

        var updated = await _repository.UpdateAsync(id, client);
        if (updated == null) return null;

        return new ClientDTO
        {
            ClientID = updated.ClientID,
            Name = updated.Name,
            Email = updated.Email,
            Phone = updated.Phone,
            Company = updated.Company
        };
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }
}
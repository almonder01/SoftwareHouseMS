using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;
using backend.Repositories.Interfaces;

namespace backend.Repositories;

public class DeveloperRepository : IDeveloperRepository
{
    private readonly AppDbContext _context;

    public DeveloperRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Developer>> GetAllAsync()
    {
        return await _context.Developers.ToListAsync();
    }

    public async Task<Developer?> GetByIdAsync(int id)
    {
        return await _context.Developers.FindAsync(id);
    }

    public async Task<Developer> CreateAsync(Developer developer)
    {
        _context.Developers.Add(developer);
        await _context.SaveChangesAsync();
        return developer;
    }

    public async Task<Developer?> UpdateAsync(int id, Developer developer)
    {
        var existing = await _context.Developers.FindAsync(id);
        if (existing == null) return null;

        existing.Name = developer.Name;
        existing.Email = developer.Email;
        existing.Position = developer.Position;

        await _context.SaveChangesAsync();
        return existing;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var developer = await _context.Developers.FindAsync(id);
        if (developer == null) return false;

        _context.Developers.Remove(developer);
        await _context.SaveChangesAsync();
        return true;
    }
}
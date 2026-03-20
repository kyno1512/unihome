using Ba_unihome.Models.DTOs;

namespace Ba_unihome.Services.Interfaces
{
    public interface IAuthService
    {
        Task<object> RegisterAsync(RegisterRequest request);
        Task<object> LoginAsync(LoginRequest request);
    }
}

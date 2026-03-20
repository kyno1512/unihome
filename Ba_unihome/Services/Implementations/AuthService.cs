using Ba_unihome.Models;
using Ba_unihome.Models.DTOs;
using Ba_unihome.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Ba_unihome.Services.Implementations
{
    public class AuthService : IAuthService
    {
        private readonly UnihomeContext _context;

        public AuthService(UnihomeContext context)
        {
            _context = context;
        }

        public async Task<object> RegisterAsync(RegisterRequest request)
        {
            // 1. Kiểm tra Email tồn tại
            var isEmailExist = await _context.NguoiDungs.AnyAsync(u => u.Email == request.Email);
            if (isEmailExist)
            {
                return new { Success = false, Error = "Email này đã được sử dụng!" };
            }

            // 2. Tạo đối tượng NguoiDung mới.
            var newUser = new NguoiDung
            {
                Email = request.Email,
                FullName = request.FullName,
                PasswordHash = request.Password, // Note: Thực tế cần được hash.
                RoleId = 0 // Assign default User role (0) as requested
            };

            // 3. Thêm vào DB và lưu 
            _context.NguoiDungs.Add(newUser);
            await _context.SaveChangesAsync();

            return new { Success = true, UserId = newUser.UserId, Message = "Đăng ký thành công!" };
        }

        public async Task<object> LoginAsync(LoginRequest request)
        {
            // 1. Kiểm tra Email tồn tại
            var user = await _context.NguoiDungs.SingleOrDefaultAsync(u => u.Email == request.Email);
            if (user == null)
            {
                return new { Success = false, Error = "Email hoặc mật khẩu không chính xác!" };
            }

            // 2. Kiểm tra mật khẩu (Hiện tại so sánh chuỗi, thực tế nên dùng bcrypt/hash)
            if (user.PasswordHash != request.Password)
            {
                return new { Success = false, Error = "Email hoặc mật khẩu không chính xác!" };
            }

            // 3. (Tùy chọn) Có thể trả về JWT Token ở bước này, nhưng hiện tại trả về Success và UserId
            return new { Success = true, UserId = user.UserId, RoleId = user.RoleId, Email = user.Email, FullName = user.FullName, Message = "Đăng nhập thành công!" };
        }
    }
}

using Microsoft.AspNetCore.Mvc;
using Ba_unihome.Models.DTOs;
using Ba_unihome.Services.Interfaces;

namespace Ba_unihome.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest request)
        {
            var result = await _authService.RegisterAsync(request);

            dynamic dynamicResult = result;
            if (dynamicResult != null && dynamicResult.GetType().GetProperty("Success") != null && dynamicResult.Success == false)
            {
                return BadRequest(dynamicResult.Error);
            }

            return Ok(result);
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            var result = await _authService.LoginAsync(request);

            dynamic dynamicResult = result;
            if (dynamicResult != null && dynamicResult.GetType().GetProperty("Success") != null && dynamicResult.Success == false)
            {
                return BadRequest(new { Error = dynamicResult.Error });
            }

            return Ok(result);
        }
    }
}

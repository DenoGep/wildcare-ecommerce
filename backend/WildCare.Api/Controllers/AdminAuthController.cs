using Microsoft.AspNetCore.Mvc;
using System;
using WildCare.Api.Data;
using WildCare.Api.Models;

namespace WildCare.Api.Controllers
{
    [ApiController]
    [Route("api/admin")]
    public class AdminAuthController : ControllerBase
    {
        private readonly AdminRepository _adminRepository;

        public AdminAuthController(AdminRepository adminRepository)
        {
            _adminRepository = adminRepository;
        }

        // POST: api/admin/login
        [HttpPost("login")]
        public IActionResult Login([FromBody] AdminLoginRequest request)
        {
            if (request == null ||
                string.IsNullOrWhiteSpace(request.Username) ||
                string.IsNullOrWhiteSpace(request.Password))
            {
                return BadRequest("Username and password are required.");
            }

            try
            {
                var admin = _adminRepository.Login(request.Username, request.Password);
                if (admin == null)
                {
                    return Unauthorized("Invalid admin credentials.");
                }

                var response = new AdminLoginResponse
                {
                    AdminId = admin.AdminId,
                    Username = admin.Username,
                    Role = admin.Role
                };

                return Ok(response);
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Error during admin login: " + ex.Message);
            }
        }
    }
}
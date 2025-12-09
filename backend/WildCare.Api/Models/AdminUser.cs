using System;

namespace WildCare.Api.Models
{
    public class AdminUser
    {
        public int AdminId { get; set; }
        public string Username { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty; // Bu projede düz şifre gibi kullanacağız
        public string Role { get; set; } = "Admin";
        public DateTime CreatedAt { get; set; }
        public DateTime? LastLogin { get; set; }
    }

    public class AdminLoginRequest
    {
        public string Username { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }

    public class AdminLoginResponse
    {
        public int AdminId { get; set; }
        public string Username { get; set; } = string.Empty;
        public string Role { get; set; } = "Admin";
    }
}

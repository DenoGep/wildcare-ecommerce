using System;
using System.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using WildCare.Api.Models;

namespace WildCare.Api.Data
{
    public class AdminRepository
    {
        private readonly string _connectionString;

        public AdminRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("WildCareDb")
                ?? throw new InvalidOperationException("Connection string 'WildCareDb' not found.");
        }

        public AdminUser? Login(string username, string password)
        {
            using var connection = new SqlConnection(_connectionString);
            connection.Open();

            // Bu projede PasswordHash alanını düz şifre gibi kullanıyoruz.
            var query = @"
                SELECT AdminID, Username, PasswordHash, Role, CreatedAt, LastLogin
                FROM AdminUsers
                WHERE Username = @Username AND PasswordHash = @Password;";

            using var cmd = new SqlCommand(query, connection);
            cmd.Parameters.AddWithValue("@Username", username);
            cmd.Parameters.AddWithValue("@Password", password);

            using var reader = cmd.ExecuteReader();
            if (!reader.Read())
            {
                return null;
            }

            var admin = new AdminUser
            {
                AdminId = reader.GetInt32(0),
                Username = reader.GetString(1),
                PasswordHash = reader.GetString(2),
                Role = reader.IsDBNull(3) ? "Admin" : reader.GetString(3),
                CreatedAt = reader.GetDateTime(4),
                LastLogin = reader.IsDBNull(5) ? null : reader.GetDateTime(5)
            };

            reader.Close();

            // LastLogin güncelle
            using var updateCmd = new SqlCommand(
                "UPDATE AdminUsers SET LastLogin = GETDATE() WHERE AdminID = @AdminID;",
                connection);
            updateCmd.Parameters.AddWithValue("@AdminID", admin.AdminId);
            updateCmd.ExecuteNonQuery();

            return admin;
        }
    }
}

using Microsoft.Data.SqlClient;
using WildCare.Api.Models;
using Microsoft.Extensions.Configuration;

namespace WildCare.Api.Data
{
    public class CustomerRepository
    {
        private readonly string _connectionString;

        public CustomerRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("WildCareDb") 
                ?? throw new InvalidOperationException("Connection string 'WildCareDb' not found.");
        }

        public Customer? GetCustomerByEmailAndPhone(string email, string phone)
        {
            using var connection = new SqlConnection(_connectionString);
            connection.Open();

            // Normalize phone numbers by removing whitespaces for comparison
            var normalizedPhone = phone?.Replace(" ", "").Replace("\t", "").Replace("\n", "") ?? "";
            
            var query = @"
                SELECT CustomerID, FullName, Email, Phone, CreatedAt
                FROM Customers
                WHERE Email = @Email AND REPLACE(REPLACE(REPLACE(Phone, ' ', ''), CHAR(9), ''), CHAR(10), '') = @Phone";

            using var command = new SqlCommand(query, connection);
            command.Parameters.AddWithValue("@Email", email);
            command.Parameters.AddWithValue("@Phone", normalizedPhone);

            using var reader = command.ExecuteReader();
            if (reader.Read())
            {
                return new Customer
                {
                    CustomerID = reader.GetInt32(reader.GetOrdinal("CustomerID")),
                    FullName = reader.GetString(reader.GetOrdinal("FullName")),
                    Email = reader.GetString(reader.GetOrdinal("Email")),
                    Phone = reader.GetString(reader.GetOrdinal("Phone")),
                    CreatedAt = reader.GetDateTime(reader.GetOrdinal("CreatedAt"))
                };
            }

            return null;
        }

        public Customer CreateCustomer(string fullName, string email, string phone)
        {
            using var connection = new SqlConnection(_connectionString);
            connection.Open();

            // Normalize phone number by removing whitespaces before storing
            var normalizedPhone = phone?.Replace(" ", "").Replace("\t", "").Replace("\n", "") ?? "";

            var query = @"
                INSERT INTO Customers (FullName, Email, Phone, CreatedAt)
                OUTPUT INSERTED.CustomerID, INSERTED.FullName, INSERTED.Email, INSERTED.Phone, INSERTED.CreatedAt
                VALUES (@FullName, @Email, @Phone, @CreatedAt)";

            using var command = new SqlCommand(query, connection);
            command.Parameters.AddWithValue("@FullName", fullName);
            command.Parameters.AddWithValue("@Email", email);
            command.Parameters.AddWithValue("@Phone", normalizedPhone);
            command.Parameters.AddWithValue("@CreatedAt", DateTime.Now);

            using var reader = command.ExecuteReader();
            if (reader.Read())
            {
                return new Customer
                {
                    CustomerID = reader.GetInt32(reader.GetOrdinal("CustomerID")),
                    FullName = reader.GetString(reader.GetOrdinal("FullName")),
                    Email = reader.GetString(reader.GetOrdinal("Email")),
                    Phone = reader.GetString(reader.GetOrdinal("Phone")),
                    CreatedAt = reader.GetDateTime(reader.GetOrdinal("CreatedAt"))
                };
            }

            throw new Exception("Failed to create customer.");
        }

        public Customer LoginOrCreate(string fullName, string email, string phone)
        {
            // Try to find existing customer
            var existingCustomer = GetCustomerByEmailAndPhone(email, phone);
            if (existingCustomer != null)
            {
                // Update name if it's different (in case user wants to change it)
                if (existingCustomer.FullName != fullName)
                {
                    UpdateCustomerName(existingCustomer.CustomerID, fullName);
                    existingCustomer.FullName = fullName;
                }
                return existingCustomer;
            }

            // If not found, create new customer
            return CreateCustomer(fullName, email, phone);
        }

        private void UpdateCustomerName(int customerId, string fullName)
        {
            using var connection = new SqlConnection(_connectionString);
            connection.Open();

            var query = @"
                UPDATE Customers 
                SET FullName = @FullName
                WHERE CustomerID = @CustomerID";

            using var command = new SqlCommand(query, connection);
            command.Parameters.AddWithValue("@FullName", fullName);
            command.Parameters.AddWithValue("@CustomerID", customerId);
            command.ExecuteNonQuery();
        }
    }
}


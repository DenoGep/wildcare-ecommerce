using System;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using WildCare.Api.Models;

namespace WildCare.Api.Data
{
    public class PaymentRepository
    {
        private readonly string _connectionString;

        public PaymentRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("WildCareDb")
                ?? throw new InvalidOperationException("Connection string 'WildCareDb' not found.");
        }

        public int CreatePayment(PaymentRequest request)
        {
            using var connection = new SqlConnection(_connectionString);
            connection.Open();

            using var cmd = new SqlCommand(@"
                INSERT INTO Payments (OrderID, PaymentMethod, PaymentStatus, TransactionCode, Amount, CreatedAt)
                OUTPUT INSERTED.PaymentID
                VALUES (@OrderID, @PaymentMethod, @PaymentStatus, @TransactionCode, @Amount, GETDATE());",
                connection);

            cmd.Parameters.AddWithValue("@OrderID", request.OrderId);
            cmd.Parameters.AddWithValue("@PaymentMethod", request.PaymentMethod);
            cmd.Parameters.AddWithValue("@PaymentStatus", request.PaymentStatus ?? "Paid");
            cmd.Parameters.AddWithValue("@TransactionCode",
                (object?)request.TransactionCode ?? Guid.NewGuid().ToString("N"));
            cmd.Parameters.AddWithValue("@Amount", request.Amount);

            var paymentId = (int)cmd.ExecuteScalar()!;
            return paymentId;
        }
    }
}

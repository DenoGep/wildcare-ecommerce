using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WildCare.Api.Models;
using Microsoft.Extensions.Configuration;

namespace WildCare.Api.Data
{
    public class OrderRepository
    {
        private readonly string _connectionString;

        public OrderRepository(IConfiguration configuration)
        {
            // appsettings.json içindeki "WildCareDb" connection string'i
            _connectionString = configuration.GetConnectionString("WildCareDb")
                ?? throw new InvalidOperationException("Connection string 'WildCareDb' not found.");
        }

        /// <summary>
        /// Frontend’den gelen sepet verisini SQL Server’a kaydeder.
        /// Orders + OrderItems tablolarına insert eder, oluşturulan OrderId’yi döndürür.
        /// </summary>
        public int CreateOrder(CreateOrderRequest request)
        {
            using var connection = new SqlConnection(_connectionString);
            connection.Open();

            using var transaction = connection.BeginTransaction();

            try
            {
                // 1) Ürün fiyatlarını DB'den çek
                var productPrices = GetProductPrices(connection, transaction, request.Items);

                // 2) Toplam tutarı hesapla
                decimal total = 0m;
                foreach (var item in request.Items)
                {
                    if (!productPrices.TryGetValue(item.ProductId, out var price))
                    {
                        throw new Exception($"ProductId {item.ProductId} not found in Products table.");
                    }

                    total += price * item.Quantity;
                }

                // 3) Orders tablosuna insert
                int orderId;
                using (var cmd = new SqlCommand(@"
                    INSERT INTO Orders (OrderDate, CustomerName, CustomerEmail, TotalAmount)
                    OUTPUT INSERTED.OrderId
                    VALUES (GETDATE(), @CustomerName, @CustomerEmail, @TotalAmount);",
                    connection, transaction))
                {
                    cmd.Parameters.AddWithValue("@CustomerName",
                        (object?)request.CustomerName ?? DBNull.Value);
                    cmd.Parameters.AddWithValue("@CustomerEmail",
                        (object?)request.CustomerEmail ?? DBNull.Value);
                    cmd.Parameters.AddWithValue("@TotalAmount", total);

                    orderId = (int)cmd.ExecuteScalar()!;
                }

                // 4) OrderItems tablosuna insert
                foreach (var item in request.Items)
                {
                    var unitPrice = productPrices[item.ProductId];
                    var lineTotal = unitPrice * item.Quantity;

                    using var itemCmd = new SqlCommand(@"
                        INSERT INTO OrderItems (OrderId, ProductId, Quantity, UnitPrice, LineTotal)
                        VALUES (@OrderId, @ProductId, @Quantity, @UnitPrice, @LineTotal);",
                        connection, transaction);

                    itemCmd.Parameters.AddWithValue("@OrderId", orderId);
                    itemCmd.Parameters.AddWithValue("@ProductId", item.ProductId);
                    itemCmd.Parameters.AddWithValue("@Quantity", item.Quantity);
                    itemCmd.Parameters.AddWithValue("@UnitPrice", unitPrice);
                    itemCmd.Parameters.AddWithValue("@LineTotal", lineTotal);

                    itemCmd.ExecuteNonQuery();
                }

                // 5) Her şey başarılı → Commit
                transaction.Commit();
                return orderId;
            }
            catch
            {
                // Hata durumunda rollback
                transaction.Rollback();
                throw;
            }
        }

        /// <summary>
        /// Belirli bir müşteri email'i için sipariş özetlerini döndürür (customer order history).
        /// </summary>
        public IEnumerable<OrderSummaryDto> GetOrdersByEmail(string email)
        {
            var result = new List<OrderSummaryDto>();

            using var connection = new SqlConnection(_connectionString);
            connection.Open();

            var query = @"
                SELECT 
                    o.OrderId,
                    o.OrderDate,
                    o.CustomerName,
                    o.CustomerEmail,
                    o.TotalAmount,
                    COUNT(oi.OrderItemId) AS ItemCount
                FROM Orders o
                LEFT JOIN OrderItems oi ON o.OrderId = oi.OrderId
                WHERE LOWER(LTRIM(RTRIM(o.CustomerEmail))) = LOWER(LTRIM(RTRIM(@Email)))
                GROUP BY o.OrderId, o.OrderDate, o.CustomerName, o.CustomerEmail, o.TotalAmount
                ORDER BY o.OrderDate DESC;";

            using var cmd = new SqlCommand(query, connection);
            cmd.Parameters.AddWithValue("@Email", email?.Trim() ?? string.Empty);

            using var reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                result.Add(new OrderSummaryDto
                {
                    OrderId = reader.GetInt32(0),
                    OrderDate = reader.GetDateTime(1),
                    CustomerName = reader.IsDBNull(2) ? null : reader.GetString(2),
                    CustomerEmail = reader.IsDBNull(3) ? null : reader.GetString(3),
                    TotalAmount = reader.GetDecimal(4),
                    ItemCount = reader.GetInt32(5)
                });
            }

            return result;
        }

        /// <summary>
        /// Admin dashboard için tüm siparişlerin özetini döndürür.
        /// </summary>
        public IEnumerable<OrderSummaryDto> GetAllOrders()
        {
            var result = new List<OrderSummaryDto>();

            using var connection = new SqlConnection(_connectionString);
            connection.Open();

            var query = @"
                SELECT 
                    o.OrderId,
                    o.OrderDate,
                    o.CustomerName,
                    o.CustomerEmail,
                    o.TotalAmount,
                    COUNT(oi.OrderItemId) AS ItemCount
                FROM Orders o
                LEFT JOIN OrderItems oi ON o.OrderId = oi.OrderId
                GROUP BY o.OrderId, o.OrderDate, o.CustomerName, o.CustomerEmail, o.TotalAmount
                ORDER BY o.OrderDate DESC;";

            using var cmd = new SqlCommand(query, connection);

            using var reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                result.Add(new OrderSummaryDto
                {
                    OrderId = reader.GetInt32(0),
                    OrderDate = reader.GetDateTime(1),
                    CustomerName = reader.IsDBNull(2) ? null : reader.GetString(2),
                    CustomerEmail = reader.IsDBNull(3) ? null : reader.GetString(3),
                    TotalAmount = reader.GetDecimal(4),
                    ItemCount = reader.GetInt32(5)
                });
            }

            return result;
        }

        /// <summary>
        /// Admin dashboard için ürün bazında satış özetini döndürür (sales by product chart).
        /// </summary>
        public IEnumerable<SalesByProductDto> GetSalesByProduct()
        {
            var result = new List<SalesByProductDto>();

            using var connection = new SqlConnection(_connectionString);
            connection.Open();

            var query = @"
                SELECT 
                    oi.ProductId,
                    p.Name AS ProductName,
                    SUM(oi.Quantity) AS TotalQuantity,
                    SUM(oi.LineTotal) AS TotalRevenue
                FROM OrderItems oi
                INNER JOIN Products p ON oi.ProductId = p.ProductId
                GROUP BY oi.ProductId, p.Name
                ORDER BY TotalRevenue DESC;";

            using var cmd = new SqlCommand(query, connection);

            using var reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                result.Add(new SalesByProductDto
                {
                    ProductId = reader.GetInt32(0),
                    ProductName = reader.IsDBNull(1) ? null : reader.GetString(1),
                    TotalQuantity = reader.GetInt32(2),
                    TotalRevenue = reader.GetDecimal(3)
                });
            }

            return result;
        }

        // ----------------------------------------------------
        // Helper: Products tablosundan ilgili ürünlerin fiyatlarını çeker
        // ----------------------------------------------------
        private Dictionary<int, decimal> GetProductPrices(
            SqlConnection connection,
            SqlTransaction transaction,
            IEnumerable<OrderItemDto> items)
        {
            var ids = string.Join(",", items.Select(i => i.ProductId).Distinct());
            var prices = new Dictionary<int, decimal>();

            if (string.IsNullOrWhiteSpace(ids))
            {
                return prices;
            }

            using var cmd = new SqlCommand(
                $"SELECT ProductId, Price FROM Products WHERE ProductId IN ({ids});",
                connection, transaction);

            using var reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                var id = reader.GetInt32(0);
                var price = reader.GetDecimal(1);
                prices[id] = price;
            }

            return prices;
        }
    }
}

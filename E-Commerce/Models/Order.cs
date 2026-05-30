using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace E_Commerce.Models
{
    public enum OrderStatus
    {
        Processing,
        Completed,
        Cancelled
    }

    /// <summary>
    /// Represents a customer purchase containing multiple order items.
    /// </summary>
    public class Order
    {
        public int Id { get; set; }

        [Required]
        public string UserId { get; set; } = string.Empty;

        public DateTime OrderDate { get; set; } = DateTime.UtcNow;

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal TotalAmount { get; set; }

        [Required]
        public OrderStatus Status { get; set; } = OrderStatus.Processing;

        [Required]
        [StringLength(500)]
        public string ShippingAddress { get; set; } = string.Empty;

        // Payment status details
        [StringLength(100)]
        public string? PaymentTransactionId { get; set; }

        // Navigation properties
        [ForeignKey("UserId")]
        public virtual ApplicationUser? User { get; set; }

        public virtual ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
    }
}

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace E_Commerce.Models
{
    /// <summary>
    /// Shopping cart item. Works with or without user login.
    /// For anonymous users, SessionId is used to track the cart.
    /// For authenticated users, UserId links to ApplicationUser.
    /// </summary>
    public class CartItem
    {
        public int Id { get; set; }

        // Foreign key to Product
        [Required]
        public int ProductId { get; set; }

        // Nullable — guest users use SessionId instead
        public string? UserId { get; set; }

        // Session-based tracking for anonymous users
        [StringLength(200)]
        public string? SessionId { get; set; }

        [Required]
        [Range(1, int.MaxValue)]
        public int Quantity { get; set; } = 1;

        public DateTime AddedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        [ForeignKey("ProductId")]
        public virtual Product? Product { get; set; }

        [ForeignKey("UserId")]
        public virtual ApplicationUser? User { get; set; }
    }
}

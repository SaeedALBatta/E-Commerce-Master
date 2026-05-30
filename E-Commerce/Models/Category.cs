using System.ComponentModel.DataAnnotations;

namespace E_Commerce.Models
{
    /// <summary>
    /// Product category for organizing items in the shop.
    /// </summary>
    public class Category
    {
        public int Id { get; set; }

        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;

        [StringLength(500)]
        public string? Description { get; set; }

        [StringLength(500)]
        public string? ImageUrl { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation
        public virtual ICollection<Product> Products { get; set; } = new List<Product>();
    }
}

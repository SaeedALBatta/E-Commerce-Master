using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace E_Commerce.Controllers
{
    [Authorize(Roles = "Admin")]
    public class AdminController : Controller
    {
        public IActionResult Dashboard()
        {
            return View();
        }

        public IActionResult UserManagement()
        {
            return View();
        }

        public IActionResult MarketplaceModeration()
        {
            return View();
        }

        public IActionResult ArtifactManagement()
        {
            return View();
        }

        public IActionResult Vault()
        {
            return View();
        }
    }
}

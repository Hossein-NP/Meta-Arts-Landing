/* =====================================================
   📱 MOBILE NAVIGATION SYSTEM
   -----------------------------------------------------
   Controls:
   - Open mobile nav when hamburger is clicked
   - Show overlay
   - Close menu when overlay is clicked
   - Close menu on ESC key
   ===================================================== */


/* ------------------------------
   DOM References
   ------------------------------ */

// Hamburger button (menu trigger)
const hamburgerMenu = document.querySelector(".hamburger-menu");

// Mobile navigation drawer/panel
const mobileNav = document.querySelector(".nav-mobo");

// Fullscreen overlay behind the menu
const overlay = document.querySelector(".overlay");


/* ------------------------------
   Menu Open / Close Handlers
   ------------------------------ */

/**
 * Opens the mobile menu and activates the overlay.
 */
function openMenu() {
  mobileNav.classList.add("nav-mobo--show");
  overlay.classList.add("overlay--show");
}

/**
 * Closes the mobile menu and hides the overlay.
 */
function closeMenu() {
  mobileNav.classList.remove("nav-mobo--show");
  overlay.classList.remove("overlay--show");
}


/* ------------------------------
   Event Listeners
   ------------------------------ */

// Click hamburger → open menu
hamburgerMenu.addEventListener("click", openMenu);

// Click overlay → close menu
overlay.addEventListener("click", closeMenu);

// Press ESC → close menu
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeMenu();
  }
});

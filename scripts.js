// scripts.js
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("show");

    // Update aria-expanded for accessibility
    const isOpen = mainNav.classList.contains("show");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when a link is clicked (mobile UX improvement)
  mainNav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      mainNav.classList.remove("show");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

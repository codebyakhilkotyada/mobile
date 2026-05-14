// Navbar: scroll glass, mobile menu, secret hover-type admin trigger.
import { ADMIN_PASSWORD, ADMIN_SECRET_WORD } from "./config.js";
import { openAdminPanel } from "./admin.js";

export function initNavbar() {
  const nav = document.getElementById("navbar");
  const menuBtn = document.getElementById("menu-toggle");
  const menuIcon = document.getElementById("menu-icon");
  const menu = document.getElementById("mobile-menu");
  const brand = document.getElementById("brand");
  const pwModal = document.getElementById("admin-pw-modal");
  const pwForm = document.getElementById("admin-pw-form");
  const pwInput = document.getElementById("admin-pw-input");

  // Scroll glass
  const onScroll = () => {
    if (window.scrollY > 50) {
      nav.classList.add("glass", "py-3"); nav.classList.remove("py-5");
    } else {
      nav.classList.remove("glass", "py-3"); nav.classList.add("py-5");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  let open = false;
  const setMenu = (next) => {
    open = next;
    menu.classList.toggle("hidden", !open);
    menuIcon.setAttribute("data-lucide", open ? "x" : "menu");
    if (window.lucide) window.lucide.createIcons();
  };
  menuBtn.addEventListener("click", () => setMenu(!open));
  document.querySelectorAll(".mobile-link").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Brand secret-word listener
  let hovering = false, typed = "";
  brand.addEventListener("mouseenter", () => { hovering = true; typed = ""; });
  brand.addEventListener("mouseleave", () => { hovering = false; typed = ""; });
  brand.addEventListener("click", (e) => e.preventDefault());
  window.addEventListener("keydown", (e) => {
    if (!hovering) return;
    typed = (typed + e.key.toLowerCase()).slice(-10);
    if (typed.endsWith(ADMIN_SECRET_WORD)) { typed = ""; openPw(); }
  });

  // Password modal
  const openPw = () => { pwModal.classList.remove("hidden"); pwModal.classList.add("flex"); pwInput.value = ""; pwInput.focus(); };
  const closePw = () => { pwModal.classList.add("hidden"); pwModal.classList.remove("flex"); };
  pwModal.addEventListener("click", (e) => { if (e.target === pwModal) closePw(); });
  pwForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (pwInput.value === ADMIN_PASSWORD) { closePw(); openAdminPanel(); }
    else { pwInput.value = ""; alert("Incorrect password"); }
  });
}

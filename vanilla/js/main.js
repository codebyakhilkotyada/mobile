// Entry point — wires everything up after DOM is ready.
import { fetchPortfolioData } from "./store.js";
import { initCursor } from "./cursor.js";
import { initNavbar } from "./navbar.js";
import { initHero } from "./hero.js";
import { initSkills } from "./skills.js";
import { initServices } from "./services.js";
import { initProjects } from "./projects.js";
import { initContact } from "./contact.js";
import { initReveal } from "./reveal.js";

function ready(fn) {
  if (document.readyState !== "loading") fn();
  else document.addEventListener("DOMContentLoaded", fn);
}

ready(() => {
  // Year
  const y = document.getElementById("copy-year"); if (y) y.textContent = new Date().getFullYear();

  // Render lucide icons everywhere now that DOM is ready.
  // Lucide CDN script is `defer`, so wait a tick if it's not yet attached.
  const renderIcons = () => { if (window.lucide) window.lucide.createIcons(); };
  if (window.lucide) renderIcons(); else window.addEventListener("load", renderIcons);

  initCursor();
  initNavbar();
  initHero();
  initSkills();
  initServices();
  initProjects();
  initContact();
  initReveal();

  // Pull data from Supabase (async, will re-render hero photo, projects, contact).
  fetchPortfolioData();
});
async function testConnection() {
  const { data, error } = await window.supabaseClient
    .from("portfolio_projects")
    .select("*");

  console.log("DATA:", data);

  if (error) {
    console.error("ERROR:", error);
  }
}

testConnection();
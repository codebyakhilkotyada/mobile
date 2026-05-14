// Project cards. Combines built-in defaults with admin/Supabase ones.
import { state, subscribe } from "./store.js";
import { DEFAULT_PROJECTS } from "./config.js";
import { openCarousel } from "./carousel.js";
import { initReveal } from "./reveal.js";

function tagsHtml(tags) {
  return tags.map((t) => `<span class="text-xs font-mono px-2 sm:px-2.5 py-1 rounded-md bg-secondary text-muted-foreground">${t}</span>`).join("");
}

function render() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  const all = [...DEFAULT_PROJECTS, ...state.projects.filter((p) => p.title && p.images.length > 0)];

  grid.innerHTML = all.map((p, i) => `
    <div class="reveal glass rounded-xl overflow-hidden group hover:glow-border transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">
      <div class="h-40 sm:h-48 relative overflow-hidden">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy" width="800" height="512"
             class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div class="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center gap-3 sm:gap-4">
          <a href="${p.live_url}" target="_blank" rel="noopener noreferrer"
             class="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Live Site
          </a>
          <button data-demo="${i}" class="text-xs font-medium px-3 py-1.5 rounded-md bg-secondary/80 text-foreground hover:bg-secondary transition-colors">Demo Images</button>
        </div>
      </div>
      <div class="p-4 sm:p-6 flex flex-col flex-1">
        <h3 class="text-lg sm:text-xl font-semibold text-foreground mb-2">${p.title}</h3>
        <p class="text-muted-foreground text-xs sm:text-sm mb-4 flex-1">${p.description}</p>
        <div class="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5">${tagsHtml(p.tags)}</div>
        <div class="flex gap-2 sm:gap-3">
          <a href="${p.live_url}" target="_blank" rel="noopener noreferrer" class="btn-primary text-xs px-3 sm:px-4 py-2 flex items-center gap-1.5">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Live Demo
          </a>
          <a href="${p.github_url}" target="_blank" rel="noopener noreferrer" class="btn-outline-glow text-xs px-3 sm:px-4 py-2 flex items-center gap-1.5">
            <i data-lucide="github" class="w-3.5 h-3.5"></i> GitHub
          </a>
        </div>
      </div>
    </div>`).join("");

  grid.querySelectorAll("button[data-demo]").forEach((b) =>
    b.addEventListener("click", () => {
      const proj = all[+b.dataset.demo];
      openCarousel(proj.images, proj.title);
    })
  );

  if (window.lucide) window.lucide.createIcons();
  initReveal();
}

export function initProjects() {
  render();
  subscribe(render);
}

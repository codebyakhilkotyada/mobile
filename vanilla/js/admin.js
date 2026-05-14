// Admin panel — full vanilla port of AdminPanel.tsx.
// Hero photo upload, projects CRUD with image uploads, contact info.
import { sb } from "./supabase.js";
import { state } from "./store.js";
import { toast } from "./toast.js";

let panel, mounted = false;
let local = { heroPhoto: null, heroFile: null, projects: [], contact: null };
let activeTab = "hero";
let saving = false;

function shell() {
  return `
    <div class="glass rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col" id="admin-card">
      <div class="flex items-center justify-between p-4 sm:p-6 border-b border-border">
        <h2 class="text-xl font-bold text-foreground">Admin Panel</h2>
        <button id="admin-close" class="text-muted-foreground hover:text-foreground transition-colors"><i data-lucide="x"></i></button>
      </div>
      <div class="flex border-b border-border px-4 sm:px-6" id="admin-tabs">
        ${["hero","projects","contact"].map((k) => `
          <button data-tab="${k}" class="admin-tab px-4 py-3 text-sm font-medium transition-colors relative ${activeTab===k?"text-primary":"text-muted-foreground hover:text-foreground"}">
            ${k === "hero" ? "Hero Photo" : k === "projects" ? "Projects" : "Contact"}
            ${activeTab===k?'<div class="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></div>':""}
          </button>`).join("")}
      </div>
      <div class="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6" id="admin-body"></div>
      <div class="p-4 sm:p-6 border-t border-border flex justify-end gap-3">
        <button id="admin-cancel" class="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">Cancel</button>
        <button id="admin-save" class="btn-primary text-sm px-6 py-2 flex items-center gap-2 disabled:opacity-60">
          <i data-lucide="save" class="w-4 h-4"></i> <span id="admin-save-text">${saving ? "Saving..." : "Save Changes"}</span>
        </button>
      </div>
    </div>`;
}

function bodyHero() {
  return `
    <div class="space-y-4">
      <p class="text-sm text-muted-foreground">Upload your photo to display in the hero section beside your name.</p>
      <div class="flex flex-col items-center gap-4">
        ${local.heroPhoto ? `
          <div class="relative">
            <img src="${local.heroPhoto}" alt="Hero" class="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-2 border-primary/30" />
            <button id="admin-hero-remove" class="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-xs"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
          </div>` : ""}
        <input id="admin-hero-file" type="file" accept="image/*" class="hidden" />
        <button id="admin-hero-pick" class="btn-outline-glow text-sm px-6 py-2 flex items-center gap-2">
          <i data-lucide="upload" class="w-4 h-4"></i> ${local.heroPhoto ? "Change Photo" : "Upload Photo"}
        </button>
      </div>
    </div>`;
}

function bodyProjects() {
  const items = local.projects.map((p) => `
    <div class="glass rounded-xl p-4 space-y-3" data-pid="${p.id}">
      <div class="flex items-center justify-between">
        <input data-f="title" value="${escAttr(p.title)}" placeholder="Project title" class="bg-transparent text-foreground font-semibold text-base focus:outline-none flex-1 min-w-0" />
        <button data-act="del" class="text-destructive hover:text-destructive/80 ml-2 shrink-0"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
      </div>
      <textarea data-f="description" rows="2" placeholder="Project description..." class="w-full bg-secondary/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none resize-none">${esc(p.description)}</textarea>
      <input data-f="tags" value="${escAttr(p.tags.join(", "))}" placeholder="Tags (comma separated)" class="w-full bg-secondary/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none" />
      <div class="grid grid-cols-2 gap-2">
        <input data-f="live_url" value="${escAttr(p.live_url)}" placeholder="Live URL" class="bg-secondary/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none" />
        <input data-f="github_url" value="${escAttr(p.github_url)}" placeholder="GitHub URL" class="bg-secondary/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none" />
      </div>
      <div>
        <p class="text-xs text-muted-foreground mb-2">Project Images (max 5 each, max 5MB)</p>
        <div class="flex flex-wrap gap-2">
          ${p.images.map((img, idx) => `
            <div class="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden">
              <img src="${img}" alt="" class="w-full h-full object-cover" />
              <button data-act="rmimg" data-idx="${idx}" class="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-destructive/80 text-white flex items-center justify-center"><i data-lucide="x" class="w-2.5 h-2.5"></i></button>
            </div>`).join("")}
          ${p.images.length < 5 ? `
            <label class="w-16 h-16 sm:w-20 sm:h-20 rounded-lg border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-primary/50 transition-colors">
              <i data-lucide="image" class="text-muted-foreground w-4 h-4"></i>
              <input type="file" accept="image/*" multiple class="hidden" data-act="addimg" />
            </label>` : ""}
        </div>
      </div>
    </div>`).join("");
  return `
    <div class="space-y-6">
      <p class="text-sm text-muted-foreground">Add or manage your portfolio projects. These will appear alongside existing projects.</p>
      ${items}
      <button id="admin-add-proj" class="btn-outline-glow text-sm px-4 py-2 flex items-center gap-2 w-full justify-center">
        <i data-lucide="plus" class="w-4 h-4"></i> Add New Project
      </button>
    </div>`;
}

function bodyContact() {
  const fields = [
    { k: "email", label: "Email", placeholder: "your@email.com" },
    { k: "phone", label: "Phone", placeholder: "+1 234 567 890" },
    { k: "github", label: "GitHub URL", placeholder: "https://github.com/..." },
    { k: "linkedin", label: "LinkedIn URL", placeholder: "https://linkedin.com/in/..." },
  ];
  return `
    <div class="space-y-4">
      <p class="text-sm text-muted-foreground">Update your contact details shown on the site.</p>
      ${fields.map((f) => `
        <div>
          <label class="block text-sm font-medium text-foreground mb-1.5">${f.label}</label>
          <input data-cf="${f.k}" value="${escAttr(local.contact?.[f.k] || "")}" placeholder="${f.placeholder}"
                 class="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-sm" />
        </div>`).join("")}
    </div>`;
}

const esc = (s) => (s == null ? "" : String(s).replace(/[&<>]/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;" }[c])));
const escAttr = (s) => esc(s).replace(/"/g, "&quot;");

function rerenderBody() {
  const body = document.getElementById("admin-body");
  body.innerHTML = activeTab === "hero" ? bodyHero() : activeTab === "projects" ? bodyProjects() : bodyContact();
  if (window.lucide) window.lucide.createIcons();
  bindBody();
}

function bindBody() {
  if (activeTab === "hero") {
    const file = document.getElementById("admin-hero-file");
    document.getElementById("admin-hero-pick")?.addEventListener("click", () => file.click());
    file?.addEventListener("change", (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      if (f.size > 5 * 1024 * 1024) return toast.error("Image must be under 5MB");
      local.heroFile = f; local.heroPhoto = URL.createObjectURL(f); rerenderBody();
    });
    document.getElementById("admin-hero-remove")?.addEventListener("click", () => { local.heroPhoto = null; local.heroFile = null; rerenderBody(); });
  } else if (activeTab === "projects") {
    document.getElementById("admin-add-proj")?.addEventListener("click", () => {
      local.projects = [...local.projects, { id: String(Date.now()), title: "", description: "", tags: [], live_url: "#", github_url: "#", images: [] }];
      rerenderBody();
    });
    document.querySelectorAll("[data-pid]").forEach((card) => {
      const pid = card.dataset.pid;
      card.querySelectorAll("[data-f]").forEach((inp) => {
        inp.addEventListener("input", (e) => {
          const f = inp.dataset.f;
          let v = e.target.value;
          if (f === "tags") v = v.split(",").map((t) => t.trim()).filter(Boolean);
          local.projects = local.projects.map((p) => p.id === pid ? { ...p, [f]: v } : p);
        });
      });
      card.querySelector('[data-act="del"]')?.addEventListener("click", () => {
        local.projects = local.projects.filter((p) => p.id !== pid); rerenderBody();
      });
      card.querySelectorAll('[data-act="rmimg"]').forEach((b) => b.addEventListener("click", () => {
        const i = +b.dataset.idx;
        local.projects = local.projects.map((p) => p.id === pid ? { ...p, images: p.images.filter((_, j) => j !== i) } : p);
        rerenderBody();
      }));
      card.querySelector('input[data-act="addimg"]')?.addEventListener("change", async (e) => {
        const files = e.target.files; if (!files) return;
        const proj = local.projects.find((p) => p.id === pid); if (!proj) return;
        const newUrls = [];
        for (let i = 0; i < Math.min(files.length, 5 - proj.images.length); i++) {
          const f = files[i]; if (f.size > 5 * 1024 * 1024) continue;
          const name = `projects/${pid}/${Date.now()}_${i}_${f.name}`;
          const { data, error } = await sb.storage.from("portfolio").upload(name, f);
          if (error) { console.error(error); continue; }
          const { data: u } = sb.storage.from("portfolio").getPublicUrl(data.path);
          newUrls.push(u.publicUrl);
        }
        local.projects = local.projects.map((p) => p.id === pid ? { ...p, images: [...p.images, ...newUrls] } : p);
        rerenderBody();
      });
    });
  } else {
    document.querySelectorAll("[data-cf]").forEach((inp) => {
      inp.addEventListener("input", (e) => { local.contact[inp.dataset.cf] = e.target.value; });
    });
  }
}

function bindShell() {
  document.getElementById("admin-close").addEventListener("click", closeAdminPanel);
  document.getElementById("admin-cancel").addEventListener("click", closeAdminPanel);
  document.getElementById("admin-save").addEventListener("click", save);
  document.querySelectorAll(".admin-tab").forEach((b) =>
    b.addEventListener("click", () => { activeTab = b.dataset.tab; render(); }));
  document.getElementById("admin-card").addEventListener("click", (e) => e.stopPropagation());
  panel.addEventListener("click", (e) => { if (e.target === panel) closeAdminPanel(); });
}

function render() {
  panel.innerHTML = shell();
  rerenderBody();
  bindShell();
  if (window.lucide) window.lucide.createIcons();
}

async function save() {
  saving = true; document.getElementById("admin-save-text").textContent = "Saving...";
  try {
    let heroUrl = state.heroPhoto;
    if (local.heroFile) {
      const name = `hero/${Date.now()}_${local.heroFile.name}`;
      const { data, error } = await sb.storage.from("portfolio").upload(name, local.heroFile);
      if (error) throw error;
      heroUrl = sb.storage.from("portfolio").getPublicUrl(data.path).data.publicUrl;
    } else if (!local.heroPhoto) heroUrl = null;

    const { data: existing } = await sb.from("portfolio_profile").select("id").limit(1).maybeSingle();
    const payload = { hero_photo_url: heroUrl, email: local.contact.email, phone: local.contact.phone, github: local.contact.github, linkedin: local.contact.linkedin };
    if (existing) await sb.from("portfolio_profile").update(payload).eq("id", existing.id);
    else await sb.from("portfolio_profile").insert(payload);

    await sb.from("portfolio_project_images").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    await sb.from("portfolio_projects").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    for (let i = 0; i < local.projects.length; i++) {
      const p = local.projects[i];
      const { data: ins } = await sb.from("portfolio_projects").insert({
        title: p.title?.trim() || "Untitled Project",
        description: p.description, tags: p.tags, live_url: p.live_url, github_url: p.github_url, sort_order: i,
      }).select("id").single();
      if (ins && p.images.length) {
        await sb.from("portfolio_project_images").insert(
          p.images.map((url, idx) => ({ project_id: ins.id, image_url: url, sort_order: idx }))
        );
      }
    }
    window.dispatchEvent(new Event("portfolio-updated"));
    toast.success("Portfolio updated! Changes saved to database.");
    closeAdminPanel();
  } catch (err) {
    console.error(err); toast.error("Failed to save. Please try again.");
  } finally {
    saving = false;
    const t = document.getElementById("admin-save-text"); if (t) t.textContent = "Save Changes";
  }
}

export function openAdminPanel() {
  if (!panel) panel = document.getElementById("admin-panel");
  local = {
    heroPhoto: state.heroPhoto,
    heroFile: null,
    projects: state.projects.map((p) => ({ ...p, tags: [...p.tags], images: [...p.images] })),
    contact: { ...state.contact },
  };
  activeTab = "hero";
  panel.classList.remove("hidden"); panel.classList.add("flex");
  render();
}
export function closeAdminPanel() {
  if (!panel) return;
  panel.classList.add("hidden"); panel.classList.remove("flex");
  panel.innerHTML = "";
}

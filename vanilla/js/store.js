// Vanilla replacement for usePortfolioData hook.
// Fetches profile + projects + project images, caches in module-level state,
// emits "portfolio-updated" event so consumers can re-render.
import { sb } from "./supabase.js";
import { DEFAULT_CONTACT } from "./config.js";

export const state = {
  loading: true,
  heroPhoto: null,
  projects: [],
  contact: { ...DEFAULT_CONTACT },
};

const subscribers = new Set();
export const subscribe = (fn) => { subscribers.add(fn); return () => subscribers.delete(fn); };
const emit = () => subscribers.forEach((fn) => { try { fn(state); } catch (e) { console.error(e); } });

export async function fetchPortfolioData() {
  try {
    const { data: profile } = await sb.from("portfolio_profile").select("*").limit(1).maybeSingle();
    const { data: projects } = await sb.from("portfolio_projects").select("*").order("sort_order", { ascending: true });
    const { data: images } = await sb.from("portfolio_project_images").select("*").order("sort_order", { ascending: true });

    state.heroPhoto = profile?.hero_photo_url || null;
    state.projects = (projects || []).map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      tags: p.tags || [],
      live_url: p.live_url,
      github_url: p.github_url,
      images: (images || []).filter((i) => i.project_id === p.id).map((i) => i.image_url),
    }));
    state.contact = profile
      ? { email: profile.email, phone: profile.phone, github: profile.github, linkedin: profile.linkedin }
      : { ...DEFAULT_CONTACT };
  } catch (err) {
    console.error("Failed to fetch portfolio data:", err);
  } finally {
    state.loading = false;
    emit();
  }
}

window.addEventListener("portfolio-updated", fetchPortfolioData);

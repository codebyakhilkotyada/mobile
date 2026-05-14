const SERVICES = [
  { icon: "globe",      title: "Website Development", desc: "Custom-built, high-performance websites tailored to your business goals." },
  { icon: "layout",     title: "Landing Page Design", desc: "Conversion-optimized landing pages that capture leads and drive action." },
  { icon: "user",       title: "Portfolio Websites",  desc: "Stunning personal portfolios that showcase your work and attract clients." },
  { icon: "building-2", title: "Business Websites",   desc: "Professional web presence for businesses that builds credibility and trust." },
  { icon: "refresh-cw", title: "Website Redesign",    desc: "Modernize and revitalize your existing website for better performance." },
  { icon: "bug",        title: "Bug Fixing",          desc: "Quick diagnosis and resolution of website issues and broken functionality." },
  { icon: "search",     title: "SEO Optimization",    desc: "Improve your search rankings and organic visibility with proven strategies." },
];
export function initServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;
  grid.innerHTML = SERVICES.map((s) => `
    <div class="reveal glass rounded-xl p-6 hover:glow-border transition-all duration-500 group hover:-translate-y-1 h-full">
      <div class="w-11 h-11 rounded-lg flex items-center justify-center mb-4 bg-primary/10 transition-all duration-300 group-hover:scale-110">
        <i data-lucide="${s.icon}" class="text-primary w-5 h-5"></i>
      </div>
      <h3 class="text-base font-semibold text-foreground mb-2">${s.title}</h3>
      <p class="text-sm text-muted-foreground leading-relaxed">${s.desc}</p>
    </div>`).join("");
}

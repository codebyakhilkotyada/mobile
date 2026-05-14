// Skills section: animated bars + counters via IntersectionObserver.
const SKILLS = [
  { name: "CSS", level: 90 }, { name: "HTML", level: 85 }, { name: "React.js", level: 82 },
  { name: "Bootstrap", level: 80 }, { name: "Tailwind CSS", level: 75 }, { name: "Sass/SCSS", level: 73 },
  { name: "SEO", level: 72 }, { name: "EmailJS", level: 70 }, { name: "JavaScript", level: 60 },
];

function animateCount(el, target, dur = 1500) {
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(eased * target) + "%";
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function initSkills() {
  const root = document.getElementById("skill-bars");
  if (!root) return;
  root.innerHTML = SKILLS.map((s, i) => `
    <div class="mb-6 skill-row" data-level="${s.level}" data-index="${i}">
      <div class="flex justify-between items-center mb-2">
        <span class="text-sm font-medium text-foreground">${s.name}</span>
        <span class="text-sm font-mono text-primary skill-pct">0%</span>
      </div>
      <div class="h-2 rounded-full bg-secondary overflow-hidden">
        <div class="h-full rounded-full progress-glow skill-fill" style="width:0%; background: var(--gradient-primary); transition: width 1.5s cubic-bezier(.25,.46,.45,.94);"></div>
      </div>
    </div>`).join("");

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const row = e.target;
      const lvl = +row.dataset.level;
      const idx = +row.dataset.index;
      const fill = row.querySelector(".skill-fill");
      const pct = row.querySelector(".skill-pct");
      setTimeout(() => { fill.style.width = lvl + "%"; animateCount(pct, lvl); }, idx * 100);
      io.unobserve(row);
    });
  }, { rootMargin: "-20px" });
  root.querySelectorAll(".skill-row").forEach((r) => io.observe(r));
}

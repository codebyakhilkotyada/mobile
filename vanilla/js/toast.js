// Tiny toast utility (sonner replacement).
const root = () => document.getElementById("toasts");
function show(msg, type = "info") {
  const el = document.createElement("div");
  const tone = type === "success" ? "border-primary/50" : type === "error" ? "border-destructive/60" : "border-border";
  el.className = `glass pointer-events-auto rounded-lg px-4 py-3 text-sm text-foreground shadow-lg border ${tone} translate-y-2 opacity-0 transition-all duration-300`;
  el.textContent = msg;
  root().appendChild(el);
  requestAnimationFrame(() => { el.classList.remove("translate-y-2", "opacity-0"); });
  setTimeout(() => {
    el.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => el.remove(), 300);
  }, 3500);
}
export const toast = {
  success: (m) => show(m, "success"),
  error: (m) => show(m, "error"),
  info: (m) => show(m, "info"),
};

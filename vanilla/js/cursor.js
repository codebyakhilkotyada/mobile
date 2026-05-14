// Custom cursor (desktop only).
export function initCursor() {
  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  const isSmall = window.matchMedia("(max-width: 767px)").matches;
  if (isTouch || isSmall) return;
  const outer = document.getElementById("cursor-outer");
  const dot = document.getElementById("cursor-dot");
  if (!outer || !dot) return;
  outer.classList.remove("hidden"); dot.classList.remove("hidden");

  let x = 0, y = 0, ox = 0, oy = 0, dx = 0, dy = 0, hovering = false;
  document.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });
  document.addEventListener("mouseover", (e) => {
    const t = e.target;
    hovering = !!(t.closest && t.closest("a, button, [role='button'], input, textarea, select"));
  });

  function tick() {
    const size = hovering ? 40 : 20;
    outer.style.width = size + "px";
    outer.style.height = size + "px";
    ox += (x - size / 2 - ox) * 0.18;
    oy += (y - size / 2 - oy) * 0.18;
    dx += (x - 2 - dx) * 0.45;
    dy += (y - 2 - dy) * 0.45;
    outer.style.transform = `translate(${ox}px, ${oy}px)`;
    dot.style.transform = `translate(${dx}px, ${dy}px)`;
    requestAnimationFrame(tick);
  }
  tick();
}

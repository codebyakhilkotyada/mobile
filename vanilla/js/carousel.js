// Lightbox carousel for project images. Auto-advance + keyboard + swipe.
let images = [], title = "", idx = 0, timer = null;
let modal, img, counter, titleEl, dots;

function render() {
  img.src = images[idx];
  counter.textContent = `${idx + 1} / ${images.length}`;
  dots.innerHTML = images.map((_, i) =>
    `<button data-i="${i}" class="w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === idx ? "bg-primary scale-125" : "bg-muted-foreground/40"}"></button>`
  ).join("");
  // Slide transition
  if (window.gsap) {
    window.gsap.fromTo(img, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" });
  }
}

function next() { idx = (idx + 1) % images.length; render(); }
function prev() { idx = (idx - 1 + images.length) % images.length; render(); }

export function openCarousel(imgs, t) {
  if (!modal) cacheRefs();
  images = imgs; title = t; idx = 0;
  titleEl.textContent = title;
  modal.classList.remove("hidden"); modal.classList.add("flex");
  render();
  timer = setInterval(next, 2000);
}
function close() {
  modal.classList.add("hidden"); modal.classList.remove("flex");
  if (timer) clearInterval(timer); timer = null;
}

function cacheRefs() {
  modal = document.getElementById("carousel-modal");
  img = document.getElementById("carousel-img");
  counter = document.getElementById("carousel-counter");
  titleEl = document.getElementById("carousel-title");
  dots = document.getElementById("carousel-dots");

  document.getElementById("carousel-close").addEventListener("click", close);
  document.getElementById("carousel-next").addEventListener("click", next);
  document.getElementById("carousel-prev").addEventListener("click", prev);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  dots.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]"); if (!b) return;
    idx = +b.dataset.i; render();
  });
  window.addEventListener("keydown", (e) => {
    if (modal.classList.contains("hidden")) return;
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
    else if (e.key === "Escape") close();
  });

  // Swipe support
  let sx = 0;
  img.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  img.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (dx < -50) next(); else if (dx > 50) prev();
  });
}

// IntersectionObserver-based reveal — replaces ScrollReveal/TextReveal Framer components.
export function initReveal() {
  const els = document.querySelectorAll(".reveal, .reveal-left");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "-40px 0px" });
  els.forEach((el) => io.observe(el));
}

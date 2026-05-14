// Hero: photo hydration, role typer, tagline typer, GSAP entrance + particles.
import { state, subscribe } from "./store.js";

const ROLES = ["Fullstack Developer","Web Developer","Logo Designer","Frontend Developer","UI/UX Enthusiast","React Developer","Freelance Developer"];
const TAGLINE = "I build modern, high-performing websites that help businesses attract and convert clients.";

function startRoleTyper() {
  const el = document.getElementById("role-typer");
  let i = 0, n = 0, deleting = false;
  const tick = () => {
    const word = ROLES[i];
    if (!deleting && n < word.length) { el.textContent = word.slice(0, ++n); setTimeout(tick, 60); }
    else if (!deleting && n === word.length) { setTimeout(() => { deleting = true; tick(); }, 1000); }
    else if (deleting && n > 0) { el.textContent = word.slice(0, --n); setTimeout(tick, 30); }
    else { deleting = false; i = (i + 1) % ROLES.length; setTimeout(tick, 100); }
  };
  tick();
}

function startTaglineTyper() {
  const el = document.getElementById("tagline-typer");
  let i = 0;
  const tick = () => {
    if (i <= TAGLINE.length) { el.textContent = TAGLINE.slice(0, i++); setTimeout(tick, 35); }
  };
  tick();
}

function buildParticles() {
  const root = document.getElementById("particles");
  if (!root) return;
  const small = window.matchMedia("(max-width: 767px)").matches;
  const count = small ? 12 : 40;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    const size = Math.random() * 3 + 1;
    p.className = "absolute rounded-full";
    p.style.cssText = `left:${Math.random() * 100}%; top:${Math.random() * 100}%; width:${size}px; height:${size}px; background:hsl(210 100% 60% / ${0.1 + Math.random() * 0.2});`;
    frag.appendChild(p);
    if (window.gsap) {
      window.gsap.to(p, {
        y: -30, opacity: 0.6,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 5,
        repeat: -1, yoyo: true, ease: "sine.inOut",
      });
    }
  }
  root.appendChild(frag);
}

function entranceAnim() {
  if (!window.gsap) return;
  window.gsap.from(".hero-fade", {
    opacity: 0, y: 30, duration: 0.8, stagger: 0.2, ease: "power2.out",
  });
}

function hydratePhoto() {
  if (!state.heroPhoto) return;
  const img = document.getElementById("hero-photo");
  const wrap = document.getElementById("hero-photo-wrap");
  img.src = state.heroPhoto;
  wrap.classList.remove("hidden");
}

export function initHero() {
  buildParticles();
  startRoleTyper();
  startTaglineTyper();
  entranceAnim();
  hydratePhoto();
  subscribe(hydratePhoto);
}

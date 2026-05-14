// Public configuration. Anon/publishable key is safe to expose with RLS enabled.
export const SUPABASE_URL = "https://xjswhaniianwwjggkicy.supabase.co";
export const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhqc3doYW5paWFud3dqZ2draWN5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxNjU0ODcsImV4cCI6MjA5MTc0MTQ4N30.YRwttxgpAlF-30gIyAY_sOiJoWkcUXKXGIUA4rHT4f4";

export const ADMIN_PASSWORD = "akhil2024";
export const ADMIN_SECRET_WORD = "akhil";

export const EMAILJS_SERVICE_ID = "service_b8l1ute";
export const EMAILJS_TEMPLATE_ADMIN = "template_iu57cuj";
export const EMAILJS_TEMPLATE_CLIENT = "template_pnx56pi";
export const EMAILJS_PUBLIC_KEY = "Rbg6gAw7jWQ69oYj8";
export const DEFAULT_ADMIN_PHONE = "8317609312";
export const DEFAULT_COUNTRY_CODE = "91";

export const DEFAULT_CONTACT = {
  email: "thisisakhilkotyada@gmail.com",
  phone: "8317609312",
  github: "https://github.com/akhilkotyada",
  linkedin: "https://linkedin.com/in/akhilkotyada",
};

export const DEFAULT_PROJECTS = [
  {
    title: "E-Commerce Platform",
    description: "A modern, fully responsive e-commerce website with seamless checkout flow and optimized performance for maximum conversions.",
    tags: ["React", "Tailwind CSS", "Stripe", "Node.js"],
    live_url: "#", github_url: "#",
    images: ["/assets/projects/ecommerce-1.jpg", "/assets/projects/ecommerce-2.jpg", "/assets/projects/ecommerce-3.jpg"],
  },
  {
    title: "SaaS Landing Page",
    description: "High-converting landing page for a SaaS startup featuring animated sections, testimonials, and integrated lead capture forms.",
    tags: ["HTML", "CSS", "JavaScript", "GSAP"],
    live_url: "#", github_url: "#",
    images: ["/assets/projects/saas-1.jpg", "/assets/projects/saas-2.jpg", "/assets/projects/saas-3.jpg"],
  },
  {
    title: "Portfolio Website",
    description: "A premium portfolio for a creative professional with smooth scroll animations, dynamic content, and mobile-first design.",
    tags: ["React", "Framer Motion", "Tailwind CSS"],
    live_url: "#", github_url: "#",
    images: ["/assets/projects/portfolio-1.jpg", "/assets/projects/portfolio-2.jpg", "/assets/projects/portfolio-3.jpg"],
  },
];

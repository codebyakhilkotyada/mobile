// Contact form + EmailJS dual send + dynamic contact info from store.
import { state, subscribe } from "./store.js";
import {
  EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ADMIN, EMAILJS_TEMPLATE_CLIENT, EMAILJS_PUBLIC_KEY,
  DEFAULT_ADMIN_PHONE, DEFAULT_COUNTRY_CODE,
} from "./config.js";
import { toast } from "./toast.js";

function toWa(phone) {
  const d = (phone || "").replace(/\D/g, ""); if (!d) return "";
  if (d.length === 10) return DEFAULT_COUNTRY_CODE + d;
  if (d.length === 12 && d.startsWith(DEFAULT_COUNTRY_CODE)) return d;
  return d.length > 10 ? d : DEFAULT_COUNTRY_CODE + d;
}

function renderInfo() {
  const c = state.contact;
  const email = c.email?.trim() || "thisisakhilkotyada@gmail.com";
  const phone = c.phone?.trim() && c.phone.trim() !== "+1 (234) 567-890" ? c.phone.trim() : DEFAULT_ADMIN_PHONE;
  const digits = phone.replace(/\D/g, "") || DEFAULT_ADMIN_PHONE;
  const wa = toWa(phone);
  const display = digits.length === 10 ? `+${DEFAULT_COUNTRY_CODE} ${digits}` : `+${digits}`;
  const items = [
    { icon: "mail", label: email, href: `mailto:${email}` },
    { icon: "phone", label: display, href: `tel:+${wa}` },
    { icon: "github", label: c.github.replace("https://", ""), href: c.github },
    { icon: "linkedin", label: c.linkedin.replace("https://", ""), href: c.linkedin },
  ];
  document.getElementById("contact-info").innerHTML = items.map((it) => `
    <a href="${it.href}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-300 group">
      <div class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-primary/10 transition-all duration-300 group-hover:scale-110">
        <i data-lucide="${it.icon}" class="w-4 h-4 text-primary"></i>
      </div>
      <span class="text-sm break-all">${it.label}</span>
    </a>`).join("");
  if (window.lucide) window.lucide.createIcons();
}

async function submit(e) {
  e.preventDefault();
  const form = document.getElementById("contact-form");
  const btn = document.getElementById("cf-submit");
  const txt = document.getElementById("cf-submit-text");
  const fd = new FormData(form);
  const data = { name: fd.get("name").trim(), email: fd.get("email").trim(), phone: (fd.get("phone") || "").trim(), message: fd.get("message").trim() };
  if (!data.name || !data.email || !data.message) return;
  btn.disabled = true; txt.textContent = "Sending...";

  const c = state.contact;
  const adminEmail = c.email?.trim() || "thisisakhilkotyada@gmail.com";
  const adminPhone = c.phone?.trim() && c.phone.trim() !== "+1 (234) 567-890" ? c.phone.trim() : DEFAULT_ADMIN_PHONE;
  const adminWa = toWa(adminPhone);
  const adminWaLink = `https://wa.me/+${adminWa}`;
  const submittedPhone = data.phone || "Not provided";
  const clientWa = submittedPhone === "Not provided" ? "" : toWa(submittedPhone);
  const clientWaLink = clientWa ? `https://wa.me/+${clientWa}` : "";
  const clientEmailLink = `mailto:${data.email}`;
  const adminEmailLink = `mailto:${adminEmail}`;
  const clientDetails = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${submittedPhone}\nMessage: ${data.message}`;

  const adminParams = {
    from_name: data.name, from_email: data.email, from_phone: submittedPhone,
    name: data.name, email: data.email, phone: submittedPhone, mobile: submittedPhone,
    client_name: data.name, client_email: data.email, client_phone: submittedPhone,
    user_name: data.name, user_email: data.email, user_phone: submittedPhone,
    message: data.message, client_message: data.message,
    reply_to: data.email, reply_email: data.email, reply_email_link: clientEmailLink,
    email_link: clientEmailLink, mailto_link: clientEmailLink,
    to_email: adminEmail, admin_email: adminEmail, admin_phone: adminPhone,
    whatsapp_number: clientWa || adminWa, whatsapp_link: clientWaLink || adminWaLink,
    client_whatsapp_number: clientWa, client_whatsapp_link: clientWaLink,
    admin_whatsapp_number: adminWa, admin_whatsapp_link: adminWaLink,
    client_details: clientDetails, client_details_html: clientDetails.replace(/\n/g, "<br />"),
  };
  const clientParams = {
    to_name: data.name, to_email: data.email, email: data.email, name: data.name,
    from_name: "Akhil Kotyada", from_email: adminEmail, reply_to: adminEmail, reply_email: adminEmail,
    reply_email_link: adminEmailLink, email_link: adminEmailLink, mailto_link: adminEmailLink,
    admin_email: adminEmail, admin_phone: adminPhone, contact_phone: adminPhone,
    phone: submittedPhone, message: data.message, client_message: data.message,
    whatsapp_number: adminWa, whatsapp_link: adminWaLink, admin_whatsapp_number: adminWa, admin_whatsapp_link: adminWaLink,
    client_whatsapp_number: clientWa, client_whatsapp_link: clientWaLink, client_details: clientDetails,
  };

  try {
    if (!window.emailjs) throw new Error("emailjs not loaded");
    window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ADMIN, adminParams);
    try { await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_CLIENT, clientParams); }
    catch (err) { console.warn("Auto-reply failed:", err); }
    toast.success("Message sent successfully! I'll get back to you soon.");
    form.reset();
  } catch (err) {
    console.error("EmailJS error:", err);
    toast.error("Failed to send message. Please try again or email me directly.");
  } finally {
    btn.disabled = false; txt.textContent = "Let's Work Together";
  }
}

export function initContact() {
  renderInfo();
  subscribe(renderInfo);
  document.getElementById("contact-form").addEventListener("submit", submit);
}

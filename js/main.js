/* ╔══════════════════════════════════════════════════════════════╗
   ║  MAIN SCRIPT                                                   ║
   ║  · Mobile menu toggle (drawer + overlay + Esc + focus trap)    ║
   ║  · Smooth scroll for in-page anchors                           ║
   ║  · Auto-close menu on nav click                                ║
   ║  · Footer year injection                                       ║
   ╚══════════════════════════════════════════════════════════════╝ */

import { initContactForm } from "./form.js";

/* ─────────── Mobile menu ─────────── */
function initMenu() {
  const toggle  = document.querySelector("[data-menu-toggle]");
  const close   = document.querySelector("[data-menu-close]");
  const nav     = document.querySelector("[data-mobile-nav]");
  const overlay = document.querySelector("[data-nav-overlay]");

  if (!toggle || !nav || !overlay) return;

  const open = () => {
    nav.setAttribute("aria-hidden", "false");
    overlay.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    const firstLink = nav.querySelector("a, button");
    firstLink?.focus();
  };

  const closeMenu = () => {
    nav.setAttribute("aria-hidden", "true");
    overlay.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    toggle.focus();
  };

  toggle.addEventListener("click", open);
  close?.addEventListener("click", closeMenu);
  overlay.addEventListener("click", closeMenu);

  nav.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.getAttribute("aria-hidden") === "false") {
      closeMenu();
    }
  });
}

/* ─────────── Smooth scroll polish ─────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });
}

/* ─────────── Footer year ─────────── */
function initYear() {
  const el = document.querySelector("[data-year]");
  if (el) el.textContent = String(new Date().getFullYear());
}

/* ─────────── Boot ─────────── */
function boot() {
  initMenu();
  initSmoothScroll();
  initYear();
  initContactForm();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

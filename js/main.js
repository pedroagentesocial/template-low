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

/* ─────────── Scroll reveal ───────────
   Elements with [data-reveal] fade + slide into view the first
   time they enter the viewport. Stagger children by setting
   --reveal-delay (0, 1, 2…) inline or via CSS.
   Respects prefers-reduced-motion (handled in CSS). */
function initReveal() {
  const els = document.querySelectorAll("[data-reveal]");
  if (!els.length) return;

  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  els.forEach((el) => io.observe(el));
}

/* ─────────── Boot ─────────── */
function boot() {
  initMenu();
  initSmoothScroll();
  initYear();
  initReveal();
  initContactForm();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

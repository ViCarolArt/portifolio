(function () {
  "use strict";

  /* ---------- Nav: shrink/blur on scroll ---------- */
  const nav = document.getElementById("nav");
  const onNavScroll = () => {
    if (window.scrollY > 12) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  };
  onNavScroll();
  window.addEventListener("scroll", onNavScroll, { passive: true });

  /* ---------- Mobile hamburger menu ---------- */
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  const closeMenu = () => {
    navToggle.classList.remove("active");
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  /* ---------- Active link highlight on scroll ---------- */
  const sections = document.querySelectorAll("main, section[id], .hero[id]");
  const allSections = document.querySelectorAll("[id]");
  const linkMap = new Map();
  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    const id = link.getAttribute("href").replace("#", "");
    linkMap.set(id, link);
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = linkMap.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          linkMap.forEach((l) => l.classList.remove("nav-link-active"));
          link.classList.add("nav-link-active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  linkMap.forEach((_, id) => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
    revealObserver.observe(el);
  });

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById("back-to-top");
  const onBackToTopScroll = () => {
    if (window.scrollY > 480) backToTop.classList.add("visible");
    else backToTop.classList.remove("visible");
  };
  onBackToTopScroll();
  window.addEventListener("scroll", onBackToTopScroll, { passive: true });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

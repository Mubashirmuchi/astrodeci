function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  // Apply stagger delays to children inside [data-stagger] containers
  document.querySelectorAll("[data-stagger]").forEach((group) => {
    group.querySelectorAll("[data-animate]").forEach((el, i) => {
      (el as HTMLElement).style.transitionDelay = `${i * 100}ms`;
    });
  });

  document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
}

// Run on initial load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScrollAnimations);
} else {
  initScrollAnimations();
}

// Re-run after Astro view transitions (if ever enabled)
document.addEventListener("astro:page-load", initScrollAnimations);

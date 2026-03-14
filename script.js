const header = document.getElementById("siteHeader");
const nav = document.querySelector(".nav");
const hero = document.querySelector(".hero");

const setHeader = () => {
  if (!header) return;
  if (!hero) {
    document.body.classList.add("no-hero");
    header.classList.add("is-solid");
    return;
  }

  if (window.scrollY > 24) {
    header.classList.add("is-solid");
    if (nav) nav.classList.add("scrolled");
  } else {
    header.classList.remove("is-solid");
    if (nav) nav.classList.remove("scrolled");
  }
};

const revealTargets = Array.from(
  document.querySelectorAll(".section, .story-block, .full-bleed, .reading-column")
);

revealTargets.forEach((el) => {
  if (el.classList.contains("hero")) return;
  el.classList.add("reveal");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((el) => observer.observe(el));

window.addEventListener("scroll", setHeader);
window.addEventListener("load", setHeader);

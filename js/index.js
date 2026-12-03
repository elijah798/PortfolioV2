const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Sparkling stars around "Elijah" ---------- */
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const animateStar = star => {
  star.style.setProperty("--star-left", `${rand(-10, 100)}%`);
  star.style.setProperty("--star-top", `${rand(-40, 80)}%`);
  star.style.animation = "none";
  star.offsetHeight; // restart the animation
  star.style.animation = "";
};

if (!reduceMotion) {
  const interval = 1000;
  document.querySelectorAll(".fancy__star").forEach((star, i) => {
    setTimeout(() => {
      animateStar(star);
      setInterval(() => animateStar(star), interval);
    }, i * (interval / 3));
  });
}

/* ---------- Cycling role list ---------- */
const track = document.querySelector(".roles__track");
if (track) {
  const CENTER = 2; // middle of the 5 visible rows
  // Start with "Software Engineer" in the middle, like the original layout.
  track.appendChild(track.firstElementChild);

  const setActive = () => {
    [...track.children].forEach((li, i) => li.classList.toggle("is-active", i === CENTER));
  };
  setActive();

  if (!reduceMotion) {
    setInterval(() => {
      const row = track.firstElementChild.offsetHeight;
      track.style.transition = "";
      track.style.transform = `translateY(-${row}px)`;
      track.children[CENTER].classList.remove("is-active");
      track.children[CENTER + 1].classList.add("is-active");

      track.addEventListener("transitionend", function reset(e) {
        if (e.target !== track) return;
        track.removeEventListener("transitionend", reset);
        track.style.transition = "none";
        track.appendChild(track.firstElementChild);
        track.style.transform = "translateY(0)";
        setActive();
      });
    }, 2400);
  }
}

/* ---------- Nav: scrolled state, mobile menu, active link ---------- */
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav__toggle");

const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const setMenu = open => {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
document.querySelectorAll(".nav__links a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

const navLinks = [...document.querySelectorAll(".nav__links a[href^='#']")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => sectionObserver.observe(s));

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
const observeReveals = () => document.querySelectorAll(".reveal:not(.is-visible)").forEach(el => revealObserver.observe(el));
observeReveals();

/* ---------- Projects (from js/projects.json) ---------- */
const el = (tag, props = {}, children = []) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

const renderProject = (project, i) => {
  const num = String(i + 1).padStart(2, "0");
  const tags = (project.tags || []).map(t => el("li", { textContent: t }));

  return el("article", { className: "project-card reveal" }, [
    el("a", { className: "project-card__media", href: project.link, target: "_blank", rel: "noopener", ariaLabel: `${project.title} on GitHub` }, [
      el("img", { src: project.image, alt: `Screenshot of ${project.title}`, loading: "lazy" })
    ]),
    el("div", { className: "project-card__content" }, [
      el("span", { className: "project-card__num", textContent: num }),
      el("h3", { textContent: project.title }),
      el("p", { textContent: project.description }),
      el("ul", { className: "chips" }, tags),
      el("a", { className: "project-card__link", href: project.link, target: "_blank", rel: "noopener" }, [
        "View on GitHub ",
        el("span", { className: "arrow", textContent: "↗" })
      ])
    ])
  ]);
};

fetch("js/projects.json")
  .then(res => res.json())
  .then(({ projects }) => {
    const list = document.getElementById("project-list");
    list.replaceChildren(...projects.map(renderProject));
    observeReveals();
  })
  .catch(err => console.error("Could not load projects:", err));

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

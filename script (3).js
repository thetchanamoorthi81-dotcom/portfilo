(function () {
  document.documentElement.classList.add("js");

  const root = document.documentElement;
  const navbar = document.getElementById("mainNav");
  const toTop = document.getElementById("toTop");
  const menu = document.getElementById("navMenu");

  // ----- Navbar background + back-to-top -----
  function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
    toTop.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // ----- Mobile menu: close on link click, solid bg while open -----
  if (menu && window.bootstrap) {
    menu.addEventListener("show.bs.collapse", () => navbar.classList.add("has-open"));
    menu.addEventListener("hidden.bs.collapse", () => navbar.classList.remove("has-open"));
    menu.querySelectorAll(".nav-link").forEach((link) =>
      link.addEventListener("click", () => {
        if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
      })
    );
  }

  // ----- Highlight current section in the nav -----
  const links = [...document.querySelectorAll("#navMenu .nav-link")];
  const sections = links.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  // ----- Scroll reveal -----
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // ----- Theme toggle (light by default, remembers choice) -----
  const themeBtn = document.getElementById("themeToggle");
  const themeIcon = themeBtn.querySelector("i");
  function applyTheme(t) {
    root.setAttribute("data-bs-theme", t);
    themeIcon.className = t === "dark" ? "bi bi-brightness-high" : "bi bi-moon-stars";
    themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (!saved && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) saved = "dark";
  applyTheme(saved || "light");
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // ----- Contact form: opens the visitor's email app -----
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const subject = encodeURIComponent("Hello from " + name + " (via your portfolio)");
    const body = encodeURIComponent(message + "\n\n— " + name + "\n" + email);
    window.location.href = "mailto:thechanamoorthi81@gmail.com?subject=" + subject + "&body=" + body;
    form.reset();
    form.classList.remove("was-validated");
  });

  // ----- Footer year -----
  document.getElementById("year").textContent = new Date().getFullYear();
})();

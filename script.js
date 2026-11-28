// Dark mode toggle
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");
const savedTheme = localStorage.getItem("hsc-theme");

if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggle.setAttribute("aria-label", "Aktifkan mode terang");
  if (themeLabel) themeLabel.textContent = "Light";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("hsc-theme", "light");
    themeToggle.setAttribute("aria-label", "Aktifkan mode gelap");
    if (themeLabel) themeLabel.textContent = "Dark";
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("hsc-theme", "dark");
    themeToggle.setAttribute("aria-label", "Aktifkan mode terang");
    if (themeLabel) themeLabel.textContent = "Light";
  }
});

// Navbar scroll state
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Coaching tier tabs
const tierTabs = document.querySelectorAll(".tier-tab");
const tierPanels = document.querySelectorAll(".tier-panel");

tierTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tier;

    tierTabs.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    tierPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `panel-${target}`);
    });
  });
});

// Scroll reveal animation
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));

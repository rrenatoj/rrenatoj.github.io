const toast = document.getElementById("toast");
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

const emailButton = document.querySelector("[data-copy-email]");
if (emailButton) {
  emailButton.addEventListener("click", async () => {
    const email = "renato.j.olveira@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      notify("E-mail copiado.");
    } catch {
      notify(email);
    }
  });
}

const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
const linkedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setActiveLink(id) {
  const nav = document.querySelector(".main-nav");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === "#" + id;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
      if (nav && nav.scrollWidth > nav.clientWidth) {
        const navRect = nav.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();
        const target =
          nav.scrollLeft +
          (linkRect.left - navRect.left) -
          (navRect.width - linkRect.width) / 2;
        nav.scrollTo({
          left: target,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    },
    { rootMargin: "-40% 0px -52% 0px" },
  );
  linkedSections.forEach((section) => observer.observe(section));
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setActiveLink(link.getAttribute("href").slice(1));
  });
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

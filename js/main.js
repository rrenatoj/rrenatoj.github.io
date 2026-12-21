const toast = document.getElementById("toast");
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

const copyButton = document.querySelector("[data-copy-email]");
if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const email = "renato.j.olveira@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      notify("E-mail copiado.");
    } catch {
      notify(email);
    }
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Muro de palavras do topo: letras sobem na entrada e o peso das palavras muda
const words = Array.from(document.querySelectorAll(".wall .w"));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  let index = 0;
  words.forEach((word) => {
    const text = word.textContent;
    word.textContent = "";
    for (const char of text) {
      const span = document.createElement("span");
      span.className = "ch";
      span.textContent = char;
      span.style.setProperty("--i", index++);
      word.appendChild(span);
    }
  });

  const shift = (word) => {
    const w = Number(word.style.getPropertyValue("--w"));
    const s = Number(word.style.getPropertyValue("--s"));
    word.style.setProperty("--w2", w >= 600 ? 200 : 800);
    word.style.setProperty("--s2", s >= 90 ? 75 : 100);
    word.classList.toggle("is-shifted");
  };

  words.forEach((word) => {
    word.addEventListener("pointerenter", () => shift(word));
  });

  let timer;
  const start = () => {
    timer = setInterval(() => {
      const word = words[Math.floor(Math.random() * words.length)];
      shift(word);
    }, 1400);
  };
  setTimeout(start, 1800);
  document.addEventListener("visibilitychange", () => {
    clearInterval(timer);
    if (!document.hidden) start();
  });
}

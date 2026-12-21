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

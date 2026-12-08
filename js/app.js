const toast = document.querySelector(".toast");
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelectorAll(".login-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const email = form.elements.email.value.trim();
    notify(`Demo sign-in submitted for ${email}. No account or server is connected.`);
  });
});

document.querySelectorAll(".toggle-password").forEach(button => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector("input");
    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    button.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    button.textContent = showing ? "◉" : "◎";
  });
});

document.querySelectorAll("[data-social]").forEach(button => {
  button.addEventListener("click", () => notify(`${button.dataset.social} sign-in is a UI demo. OAuth is not configured.`));
});

document.querySelectorAll(".forgot").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    notify("Password reset flow is a UI demo and is not connected to an email service.");
  });
});

document.querySelectorAll(".signup-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    notify("Sign-up screen is not included in this login UI demo.");
  });
});

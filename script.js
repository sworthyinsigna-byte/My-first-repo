const form = document.querySelector("#login-form");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector("#password-toggle");
const formStatus = document.querySelector("#form-status");

passwordToggle.addEventListener("click", () => {
    const shouldShowPassword = passwordInput.type === "password";
    passwordInput.type = shouldShowPassword ? "text" : "password";
    passwordToggle.textContent = shouldShowPassword ? "Hide" : "Show";
    passwordToggle.setAttribute("aria-pressed", String(shouldShowPassword));
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "The form is ready, but sign-in needs to be connected to an authentication service.";
});

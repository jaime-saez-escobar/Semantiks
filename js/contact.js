// Contact page: checks the form and shows a notification. Nothing is sent to a server
const form = document.getElementById("contact-form");
const toast = document.getElementById("toast-notification");
const toastClose = document.getElementById("toast-close");
let toastTimer;

function hideToast() {
  toast.style.display = "none";
}

// "required" accepts a text made only of spaces, so we check it here
function checkBlank(field) {
  const onlySpaces = field.value !== "" && field.value.trim() === "";
  field.setCustomValidity(onlySpaces ? "Please write something, not only spaces." : "");
}

[form.elements.name, form.elements.message].forEach((field) => {
  field.addEventListener("input", () => checkBlank(field));
});

// The browser only fires "submit" when every field is valid
form.addEventListener("submit", (event) => {
  event.preventDefault();
  toast.style.display = "flex";
  form.reset();

  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 4000);
});

toastClose.addEventListener("click", () => {
  clearTimeout(toastTimer);
  hideToast();
});

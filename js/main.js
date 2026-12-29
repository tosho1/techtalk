// Checks the contact form. Nothing is ever sent anywhere.

// 1. Find the parts of the page we need
const form = document.querySelector("#contact-form");
const nameField = document.querySelector("#name");
const emailField = document.querySelector("#email");
const messageField = document.querySelector("#message");
const formStatus = document.querySelector("#form-status");

// 2. Does this look like an email? It needs: text, @, text, a dot, text.
function looksLikeEmail(text) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
}

// 3. Show an error under a field. An empty error ("") clears it.
function showError(field, errorText) {
  document.querySelector("#" + field.id + "-error").textContent = errorText;
  field.setAttribute("aria-invalid", errorText !== ""); // CSS turns the border red
}

// 4. Run this each time someone submits the form
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the browser from sending the form

  // trim() removes spaces at the start and end, so "   " counts as empty
  const name = nameField.value.trim();
  const email = emailField.value.trim();
  const message = messageField.value.trim();

  // Start with no errors, then look for problems
  let nameError = "";
  let emailError = "";
  let messageError = "";

  if (name === "") {
    nameError = "Please enter your name.";
  }

  if (email === "") {
    emailError = "Please enter your email address.";
  } else if (!looksLikeEmail(email)) {
    emailError = "That email doesn't look right. Try something like name@example.com.";
  }

  if (message === "") {
    messageError = "Please write a message.";
  }

  showError(nameField, nameError);
  showError(emailField, emailError);
  showError(messageField, messageError);
  formStatus.textContent = "";

  // If something is wrong, move to the first problem and stop here
  if (nameError) {
    nameField.focus();
    return;
  }
  if (emailError) {
    emailField.focus();
    return;
  }
  if (messageError) {
    messageField.focus();
    return;
  }

  // Everything is valid
  form.reset(); // empty the fields
  formStatus.textContent = "Thank you! This is a demo form, so nothing was sent.";
});

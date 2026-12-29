// Light and dark mode. Every page loads this file in its <head>, so the
// right colours are chosen before anything is drawn on the screen.

// The <html> element. style.css looks at its data-theme to pick the colours.
const page = document.documentElement;

// Asks the device: "are you set to dark mode?"
const deviceDark = window.matchMedia("(prefers-color-scheme: dark)");

// The label we save the visitor's choice under, in their own browser
const themeKey = "techtalk-theme";

// 1. Read the saved choice. Some browsers block saving, so "try" it safely.
function readChoice() {
  try {
    return localStorage.getItem(themeKey);
  } catch (error) {
    return null; // null means "no choice saved"
  }
}

// 2. Save the choice, so that every page can find it later
function saveChoice(theme) {
  try {
    localStorage.setItem(themeKey, theme);
  } catch (error) {
    // Saving is blocked. The button still works on this page.
  }
}

// 3. Use the saved choice. If there isn't one, copy the device's setting.
function applyTheme() {
  const saved = readChoice();

  if (saved === "light" || saved === "dark") {
    page.dataset.theme = saved;
  } else if (deviceDark.matches) {
    page.dataset.theme = "dark";
  } else {
    page.dataset.theme = "light";
  }
}

// 4. Do it straight away. Do it again if the device's setting changes,
//    or if the visitor returns with the Back button.
applyTheme();
deviceDark.addEventListener("change", applyTheme);
window.addEventListener("pageshow", function (event) {
  if (event.persisted) {
    applyTheme();
  }
});

// 5. The button doesn't exist yet, so wait until the HTML has been read
document.addEventListener("DOMContentLoaded", function () {
  const themeButton = document.querySelector(".theme-button");

  themeButton.addEventListener("click", function () {
    const newTheme = page.dataset.theme === "dark" ? "light" : "dark";
    page.dataset.theme = newTheme;
    saveChoice(newTheme);
  });
});

const themeButton = document.getElementById("themeButton");

// Read the previously saved theme from localStorage.
const savedTheme = localStorage.getItem("blogTheme");

// Apply the theme and update the button label.
function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
}

// Restore the saved theme when the page opens or is refreshed.
applyTheme(savedTheme === "dark");

// Toggle the theme when the button is clicked and save the choice.
themeButton.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");

  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
  localStorage.setItem("blogTheme", isDark ? "dark" : "light");
});

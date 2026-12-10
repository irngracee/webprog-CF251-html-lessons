// Dark and default mode

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

let savedTheme = "default";

try {

    savedTheme = localStorage.getItem("iggTheme") || "default";

} catch (error) {}

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    document.documentElement.setAttribute(
        "data-bs-theme",
        isDark ? "dark" : "light"
    );

    themeIcon.className = isDark
        ? "bi bi-sun"
        : "bi bi-moon-stars";

    themeText.textContent = isDark
        ? "Default Mode"
        : "Dark Mode";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to default mode" : "Switch to dark mode"
    );

}

applyTheme(savedTheme);

themeToggle.addEventListener("click", function () {

    const selectedTheme =
        document.body.classList.contains("dark-mode")
            ? "default"
            : "dark";

    applyTheme(selectedTheme);

    try {

        localStorage.setItem("iggTheme", selectedTheme);

    } catch (error) {}

});

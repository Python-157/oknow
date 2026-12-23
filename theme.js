// OKNOW - Globales Design

function setTheme(theme) {
    if (theme !== "light" && theme !== "dark") {
        theme = "dark";
    }

    document.documentElement.dataset.theme = theme;

    localStorage.setItem("oknow-theme", theme);
}

// Gespeicherten Modus laden
const savedTheme = localStorage.getItem("oknow-theme");

setTheme(savedTheme || "dark");

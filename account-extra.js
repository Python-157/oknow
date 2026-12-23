// OKNOW - Kontofunktionen

async function getAccount() {
    const response = await fetch("./appwrite-config.json");

    if (!response.ok) {
        throw new Error("Appwrite-Konfiguration fehlt.");
    }

    const config = await response.json();

    const client = new Appwrite.Client()
        .setEndpoint(config.endpoint)
        .setProject(config.projectId);

    return new Appwrite.Account(client);
}

function showMessage(text) {
    const element = document.getElementById("message");

    if (element) {
        element.textContent = text;
    }
}

async function requireLogin() {
    const account = await getAccount();

    try {
        const user = await account.get();

        return { account, user };
    } catch (error) {
        if (error.code === 401) {
            location.replace("login.html");
            return null;
        }

        throw error;
    }
}

function validPassword(password) {
    return password.length >= 10 &&
           password.length <= 256 &&
           /[A-Z]/.test(password) &&
           /[a-z]/.test(password) &&
           /[0-9]/.test(password);
}

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("oknow-theme", theme);
}

function loadTheme() {
    const theme = localStorage.getItem("oknow-theme") || "dark";
    setTheme(theme);
}

loadTheme();

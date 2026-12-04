document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("theme-toggle");
    const searchInput = document.getElementById("global-search");
    const moduleItems = document.querySelectorAll("#modules-grid > a");

    // 1. Modo oscuro guardado en localStorage
    const savedTheme = localStorage.getItem("pediatria-theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        if (themeToggle) {
            themeToggle.textContent = "Modo Claro";
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isDark = document.body.classList.toggle("dark-mode");
            localStorage.setItem("pediatria-theme", isDark ? "dark" : "light");
            themeToggle.textContent = isDark ? "Modo Claro" : "Modo Oscuro";
        });
    }

    // 2. Buscador en tiempo real sobre las tarjetas de módulos
    if (searchInput && moduleItems.length > 0) {
        searchInput.addEventListener("input", () => {
            const term = searchInput.value.trim().toLowerCase();

            moduleItems.forEach((item) => {
                const cardText = item.textContent.toLowerCase();
                const matches = cardText.includes(term);
                item.style.display = matches ? "" : "none";
            });
        });
    }
});
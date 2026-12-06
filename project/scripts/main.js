// WDD 131 - Week 06
// Night Sky Notebook - Main JavaScript

// Select navigation elements
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#main-navigation");

// Mobile menu
menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuButton.textContent = isOpen ? "✕" : "☰";

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

// Close the menu when a link is selected
navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");

        menuButton.textContent = "☰";

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );
    });
});

// Current year
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

// Last modification date
document.querySelector("#lastModified").textContent =
    `Last Modification: ${document.lastModified}`;
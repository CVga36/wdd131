// WDD 131 - Week 06
// Night Sky Notebook - Constellation Guide

const constellations = [
    {
    name: "Orion",
    season: "winter",
    description: "Orion is one of the easiest constellations to recognize because of its three bright belt stars.",
    imageUrl: "images/orion.webp"
},
    {
        name: "Taurus",
        season: "winter",
        description: "Taurus represents a bull and contains the bright star Aldebaran."
    },
    {
        name: "Leo",
        season: "spring",
        description: "Leo represents a lion and is recognized by a group of stars shaped like a backward question mark."
    },
    {
        name: "Scorpius",
        season: "summer",
        description: "Scorpius has a curved shape that resembles a scorpion and contains the bright red star Antares."
    },
    {
        name: "Cygnus",
        season: "summer",
        description: "Cygnus represents a swan and includes the bright star Deneb."
    },
    {
        name: "Pegasus",
        season: "autumn",
        description: "Pegasus represents a winged horse and is known for its Great Square pattern."
    }
];

// Select HTML elements
const cardsContainer = document.querySelector("#constellation-cards");
const resultsCount = document.querySelector("#results-count");
const filterButtons = document.querySelectorAll(".filter-buttons button");

// Create constellation cards
function displayConstellations(constellationList) {

    cardsContainer.innerHTML = "";

    constellationList.forEach((constellation) => {

        const card = document.createElement("article");
        card.classList.add("constellation-card");

        card.innerHTML = `
            <h3>${constellation.name}</h3>
            <p><strong>Best Season:</strong> ${constellation.season}</p>
            <p>${constellation.description}</p>
        `;
        // Add a photo when one is available
if (constellation.imageUrl) {

    const image = document.createElement("img");

    image.src = constellation.imageUrl;
    image.alt = `${constellation.name} in the night sky`;
    image.loading = "lazy";
    image.decoding = "async";
    image.width = 960;
    image.height = 641;

    card.appendChild(image);
}

        cardsContainer.appendChild(card);

    });

    resultsCount.textContent =
        `Showing ${constellationList.length} constellations`;
}

// Filter constellations
function filterConstellations(season) {

    let filtered = constellations;

    if (season !== "all") {
        filtered = constellations.filter(
            (constellation) => constellation.season === season
        );
    }

    displayConstellations(filtered);
}

// Filter button events
filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedSeason = button.dataset.filter;

        filterButtons.forEach((item) => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        filterConstellations(selectedSeason);

    });

});

// Display all constellations
displayConstellations(constellations);
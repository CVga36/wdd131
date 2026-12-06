// WDD 131 - Week 06
// Night Sky Notebook - Observation Journal

// Select HTML elements
const observationForm = document.querySelector("#observation-form");
const observationList = document.querySelector("#observation-list");
const observationCount = document.querySelector("#observation-count");
const formMessage = document.querySelector("#form-message");
const clearButton = document.querySelector("#clear-observations");

// Load saved observations
let observations =
    JSON.parse(localStorage.getItem("skyObservations")) || [];

// Save observations in localStorage
function saveObservations() {
    localStorage.setItem(
        "skyObservations",
        JSON.stringify(observations)
    );
}

// Display saved observations
function displayObservations() {

    observationList.innerHTML = "";

    observationCount.textContent =
        `Saved observations: ${observations.length}`;

    if (observations.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "You have not saved any observations yet.";

        observationList.appendChild(message);

        clearButton.hidden = true;

        return;
    }

    clearButton.hidden = false;

    observations.forEach((observation) => {

        const card = document.createElement("article");

        card.classList.add("observation-card");

        const title = document.createElement("h3");

        title.textContent = observation.constellation;

        const date = document.createElement("p");

        date.textContent = `Date: ${observation.date}`;

        const location = document.createElement("p");

        location.textContent =
            `Location: ${observation.location}`;

        const notes = document.createElement("p");

        notes.textContent =
            `Notes: ${observation.notes || "No notes added"}`;

        card.append(title, date, location, notes);

        observationList.appendChild(card);

    });
}

// Handle form submission
observationForm.addEventListener("submit", (event) => {

    event.preventDefault();

    // Create an observation object
    const observation = {

        date: document.querySelector("#observation-date").value,

        location: document.querySelector("#observation-location").value.trim(),

        constellation: document.querySelector("#constellation").value,

        notes: document.querySelector("#observation-notes").value.trim()

    };

    // Check the location
    if (observation.location === "") {

        formMessage.textContent =
            "Please enter an observation location.";

        return;
    }

    // Add the observation to the array
    observations.push(observation);

    // Save the updated array
    saveObservations();

    // Update the displayed observations
    displayObservations();

    // Clear the form
    observationForm.reset();

    formMessage.textContent =
        "Your observation was saved successfully!";

});

// Delete all observations
clearButton.addEventListener("click", () => {

    const confirmed = confirm(
        "Are you sure you want to delete all observations?"
    );

    if (confirmed) {

        observations = [];

        saveObservations();

        displayObservations();

        formMessage.textContent =
            "All observations have been deleted.";

    }

});

// Display observations when the page loads
displayObservations();
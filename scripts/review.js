// WDD 131 - Week 05 Product Review Confirmation
const params = new URLSearchParams(window.location.search);
const productId = params.get("product");
const rating = params.get("rating");
const installationDate = params.get("installationDate");

// A successful GET form submission includes the required fields.
if (productId && rating && installationDate) {
    const previousCount = Number(localStorage.getItem("reviewCount")) || 0;
    const updatedCount = previousCount + 1;

    localStorage.setItem("reviewCount", String(updatedCount));
    document.querySelector("#review-count").textContent = updatedCount;

    const productNames = {
        "fc-1888": "flux capacitor",
        "fc-2050": "power laces",
        "fs-1987": "time circuits",
        "ac-2000": "low voltage reactor",
        "jj-1969": "warp equalizer"
    };
    const productName = productNames[productId] || "selected product";
    document.querySelector("#product-summary").textContent =
        `Product: ${productName} • Rating: ${rating} out of 5`;
} else {
    // Opening review.html directly should not count as a submitted review.
    document.querySelector("#confirmation-title").textContent = "No review submitted yet";
    document.querySelector("#confirmation-message").textContent =
        "Please complete the product review form first.";
    document.querySelector("#counter-panel").hidden = true;
}

// Update the common footer.
document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent =
    `Last Modification: ${document.lastModified}`;

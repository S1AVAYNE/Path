const url = "https://jxwnievaeixlsgjebspq.supabase.co/rest/v1/Mirax";
const key = "sb_publishable_hYwYQwt1wmfNIKAFG9I35A_KoeHGKM6";

const apartamentContainer = document.getElementById("apartament");
const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");
const sortFilter = document.getElementById("sortFilter");

const modal = document.getElementById("apartmentModal");
const closeBtn = document.querySelector(".close-btn");
const modalTitle = document.getElementById("modalTitle");
const modalImages = document.getElementById("modalImages");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");

let allApartments = [];

async function getApartament() {
    try {
        const res = await fetch(url, {
            method: "GET",
            headers: {
                apikey: key,
                Authorization: `Bearer ${key}`
            }
        });

        if (!res.ok) {
            throw new Error(`HTTP error: ${res.status}`);
        }

        allApartments = await res.json();
        renderApartments(allApartments);

    } catch (error) {
        console.error("Error:", error);
        apartamentContainer.innerHTML = "<p>Failed to load apartments.</p>";
    }
}

function renderApartments(data) {
    if (data.length === 0) {
        apartamentContainer.innerHTML = "<p>No apartments found matching your filters.</p>";
        return;
    }

    apartamentContainer.innerHTML = data.map(item => {
        // Split comma-separated image URLs and grab the first one for the card thumbnail
        let images = item.img ? item.img.split(',').map(img => img.trim()) : [];
        let firstImage = images.length > 0 ? images[0] : '';

        return `
            <div class="apartment-card" onclick='openModal(${JSON.stringify(item)})'>
                <img src="${firstImage}" alt="${item.name}" onerror="this.src='assets/images/home_image_mirax.png'">
                <div class="apartment-info">
                    <h2>${item.name}</h2>
                    <div class="apartment-price">
                        ${item.price}€
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// Open modal with all images & description
window.openModal = function(item) {
    modalTitle.textContent = item.name;
    modalPrice.textContent = `${item.price}€`;
    modalDescription.textContent = item.description || "No description provided.";

    // Split comma-separated URLs and display all images in the gallery popup
    let images = item.img ? item.img.split(',').map(img => img.trim()) : [];
    modalImages.innerHTML = images.map(imgSrc => `
        <img src="${imgSrc}" alt="${item.name}" onerror="this.style.display='none'">
    `).join("");

    modal.style.display = "flex";
}

// Close Modal Events
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (event) => {
    if (event.target === modal) modal.style.display = "none";
};

// Filtering & Sorting Logic
function filterAndSortApartments() {
    let filtered = [...allApartments];

    // Search query
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(item => item.name.toLowerCase().includes(searchTerm));
    }

    // Price range filter
    const priceVal = priceFilter.value;
    if (priceVal === "low") {
        filtered = filtered.filter(item => Number(item.price) < 50000);
    } else if (priceVal === "mid") {
        filtered = filtered.filter(item => Number(item.price) >= 50000 && Number(item.price) <= 100000);
    } else if (priceVal === "high") {
        filtered = filtered.filter(item => Number(item.price) > 100000);
    }

    // Sorting
    const sortVal = sortFilter.value;
    if (sortVal === "asc") {
        filtered.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortVal === "desc") {
        filtered.sort((a, b) => Number(b.price) - Number(a.price));
    }

    renderApartments(filtered);
}

searchInput.addEventListener("input", filterAndSortApartments);
priceFilter.addEventListener("change", filterAndSortApartments);
sortFilter.addEventListener("change", filterAndSortApartments);

getApartament();
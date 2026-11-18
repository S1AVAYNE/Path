const url = "https://jxwnievaeixlsgjebspq.supabase.co/rest/v1/Mirax";
const key = "sb_publishable_hYwYQwt1wmfNIKAFG9I35A_KoeHGKM6";

const apartamentContainer = document.getElementById("apartament");
const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");
const sortFilter = document.getElementById("sortFilter");

let allApartments = [];

async function getApartament() {
    const res = await fetch(url, {
        method: "GET",
        headers: {
            apikey: key,
            Authorization: `Bearer ${key}`
        }
    });

    allApartments = await res.json();
    renderApartments(allApartments);
}

function renderApartments(data) {
    apartamentContainer.innerHTML = data.map(item => {
        let images = item.img.split(',');
        let firstImage = images[0];

        return `
            <div class="apartment-card">
                <img src="${firstImage}" alt="${item.name}">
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
        filtered = filtered.filter(item => Number(item.price) < 100000);
    } else if (priceVal === "mid") {
        filtered = filtered.filter(item => Number(item.price) >= 100000 && Number(item.price) <= 200000);
    } else if (priceVal === "high") {
        filtered = filtered.filter(item => Number(item.price) > 200000);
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
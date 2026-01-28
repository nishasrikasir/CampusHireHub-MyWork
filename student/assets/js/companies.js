
const container = document.getElementById("companiesContainer");
const searchInput = document.getElementById("searchBox");

let allCompanies = [];

fetch("assets/data/companies.json")
    .then(res => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
    })
    .then(data => {
        allCompanies = Array.isArray(data) ? data : [];
        renderCompanies(allCompanies);
    })
    .catch(err => {
        console.warn("Failed to load companies.json:", err);
        if (container) {
            container.innerHTML = '<div class="card" style="padding:12px;">Failed to load companies data. Please ensure the site is served over HTTP and try again.</div>';
        }
    });

function renderCompanies(companies) {
    if (!container) return;
    container.innerHTML = "";

    if (!companies || companies.length === 0) {
        const empty = document.createElement("div");
        empty.className = "card";
        empty.style.padding = "12px";
        empty.textContent = "No companies found. Try adjusting search.";
        container.appendChild(empty);
        return;
    }

    companies.forEach(company => {
        const card = document.createElement("div");
        card.className = "company-card";

        card.innerHTML = `
            <h3>${company.name || 'Company'}</h3>
        `;

        container.appendChild(card);
    });
}

// Search
if (searchInput) {
    searchInput.addEventListener("input", () => {
        applyFilters();
    });
}

function applyFilters() {
    const searchText = (searchInput?.value || '').toLowerCase();

    let filtered = allCompanies.filter(c =>
        c.name.toLowerCase().includes(searchText)
    );

    renderCompanies(filtered);
}

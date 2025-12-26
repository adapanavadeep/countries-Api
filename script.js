const countriesContainer = document.getElementById("countries");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

let allCountries = [];

/* Fetch Countries */
async function fetchCountries() {
    try {
        const response = await fetch(
            "https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags"
        );

        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        allCountries = await response.json();
        displayCountries(allCountries);

    } catch (error) {
        console.error(error);
        countriesContainer.innerHTML =
            "<p style='color:white'>Failed to load countries.</p>";
    }
}

/* Display Countries */
function displayCountries(countries) {
    countriesContainer.innerHTML = "";

    if (!countries || countries.length === 0) {
        countriesContainer.innerHTML =
            "<p style='color:white'>No countries found.</p>";
        return;
    }

    countries.forEach(country => {
        const card = document.createElement("div");
        card.className = "country-card";

        card.innerHTML = `
            <div class="flag-box">
                <img src="${country.flags.svg}" alt="Flag of ${country.name.common}">
            </div>
            <div class="country-info">
                <h2>${country.name.common}</h2>
                <p><span>Capital:</span> ${country.capital?.[0] || "N/A"}</p>
                <p><span>Region:</span> ${country.region}</p>
                <p><span>Population:</span> ${country.population.toLocaleString()}</p>
            </div>
        `;

        countriesContainer.appendChild(card);
    });
}

/* Search */
function handleSearch() {
    const value = searchInput.value.toLowerCase().trim();

    if (value === "") {
        displayCountries(allCountries);
        return;
    }

    const filtered = allCountries.filter(country => {
        const name = country.name.common.toLowerCase();
        const capital = country.capital?.[0]?.toLowerCase() || "";
        return name.includes(value) || capital.includes(value);
    });

    displayCountries(filtered);
}

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keyup", e => {
    if (e.key === "Enter") handleSearch();
});

fetchCountries();

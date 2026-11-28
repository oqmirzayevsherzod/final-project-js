import { fetchJson } from "./api.js";

const DATA_URL = "data/artworks.json";
const PAGE_SIZE = 10;

// The app state: all data plus the current filter, sort and page settings
const state = {
    artworks: [],
    searchText: "",
    medium: "all",
    sortBy: "default",
    currentPage: 1,
};

// Creates one card element for one artwork
function createArtworkCard(artwork) {
    const item = document.createElement("li");
    item.className = "works__item";

    const image = document.createElement("img");
    image.className = "works__image";
    image.src = artwork.image;
    image.alt = artwork.title;
    image.loading = "lazy";

    const title = document.createElement("h3");
    title.className = "works__name";
    title.textContent = artwork.title;

    const medium = document.createElement("p");
    medium.textContent = artwork.medium;

    const price = document.createElement("p");
    price.className = "works__price";
    price.textContent = `$${artwork.price}`;

    item.append(image, title, medium, price);
    return item;
}

// Shows the given artworks inside the list
function renderArtworks(artworks, list) {
    list.innerHTML = "";
    artworks.forEach((artwork) => {
        list.appendChild(createArtworkCard(artwork));
    });
}

// Filters by search text and medium, then sorts. Returns a new array.
function getVisibleArtworks() {
    const search = state.searchText.trim().toLowerCase();

    const result = state.artworks.filter((artwork) => {
        const matchesSearch = artwork.title.toLowerCase().includes(search);
        const matchesMedium = state.medium === "all" || artwork.medium === state.medium;
        return matchesSearch && matchesMedium;
    });

    if (state.sortBy === "price-asc") {
        result.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
        result.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === "title-asc") {
        result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
}

// Returns only the artworks that belong to the current page
function getPageItems(visible) {
    const start = (state.currentPage - 1) * PAGE_SIZE;
    return visible.slice(start, start + PAGE_SIZE);
}

// Adds one option per unique medium to the filter dropdown
function populateMediumFilter(artworks, select) {
    const mediums = [...new Set(artworks.map((artwork) => artwork.medium))].sort();

    mediums.forEach((medium) => {
        const option = document.createElement("option");
        option.value = medium;
        option.textContent = medium;
        select.appendChild(option);
    });
}

// Updates the page label and enables or disables the buttons
function updatePagination(elements, totalPages) {
    elements.pageInfo.textContent = `Page ${state.currentPage} of ${totalPages}`;
    elements.prevButton.disabled = state.currentPage <= 1;
    elements.nextButton.disabled = state.currentPage >= totalPages;
}

// Recalculates the visible list and updates the whole page
function refresh(elements) {
    const visible = getVisibleArtworks();
    const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));

    // Keep the current page inside the valid range (for example, after a filter)
    if (state.currentPage > totalPages) {
        state.currentPage = totalPages;
    }

    const pageItems = getPageItems(visible);
    renderArtworks(pageItems, elements.list);
    updatePagination(elements, totalPages);

    const from = visible.length === 0 ? 0 : (state.currentPage - 1) * PAGE_SIZE + 1;
    const to = (state.currentPage - 1) * PAGE_SIZE + pageItems.length;
    elements.count.textContent = `Showing ${from}-${to} of ${visible.length} works`;
}

// Connects the controls to the state and loads the data
async function init() {
    const elements = {
        list: document.querySelector(".works__list"),
        errorBox: document.querySelector(".works__error"),
        search: document.querySelector(".works__search"),
        mediumFilter: document.querySelector(".works__medium-filter"),
        sort: document.querySelector(".works__sort"),
        count: document.querySelector(".works__count"),
        prevButton: document.querySelector(".pagination__button--prev"),
        nextButton: document.querySelector(".pagination__button--next"),
        pageInfo: document.querySelector(".pagination__info"),
    };

    try {
        state.artworks = await fetchJson(DATA_URL);
    } catch (error) {
        elements.errorBox.textContent = "Could not load artworks. Please try again later.";
        elements.errorBox.hidden = false;
        return;
    }

    populateMediumFilter(state.artworks, elements.mediumFilter);

    // When the search, filter or sort changes, go back to page 1
    elements.search.addEventListener("input", (event) => {
        state.searchText = event.target.value;
        state.currentPage = 1;
        refresh(elements);
    });

    elements.mediumFilter.addEventListener("change", (event) => {
        state.medium = event.target.value;
        state.currentPage = 1;
        refresh(elements);
    });

    elements.sort.addEventListener("change", (event) => {
        state.sortBy = event.target.value;
        state.currentPage = 1;
        refresh(elements);
    });

    elements.prevButton.addEventListener("click", () => {
        state.currentPage -= 1;
        refresh(elements);
    });

    elements.nextButton.addEventListener("click", () => {
        state.currentPage += 1;
        refresh(elements);
    });

    refresh(elements);
}

init();
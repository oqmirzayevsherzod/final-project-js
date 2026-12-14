import { fetchJson } from "./api.js";
import { hideError, showError } from "./ui.js";
import { addToCart } from "./cart.js";
import { loadCart, saveCart } from "./cart-storage.js";
import {
    filterArtworks,
    sortArtworks,
    getPageCount,
    getPageItems,
} from "./artworks.js";

const DATA_URL = "data/artworks.json";
const PAGE_SIZE = 10;

// The app state: all data plus the current filter, sort and page settings
export const state = {
    artworks: [],
    searchText: "",
    medium: "all",
    sortBy: "default",
    currentPage: 1,
};

// Creates one card element for one artwork
export function createArtworkCard(artwork) {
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

    const buyButton = document.createElement("button");
    buyButton.className = "works__buy-button";
    buyButton.type = "button";
    buyButton.textContent = "Buy";
    buyButton.addEventListener("click", () => {
        const errorBox = document.querySelector(".works__error");
        const updatedCart = addToCart(loadCart(), artwork);

        if (!saveCart(updatedCart)) {
            showError(errorBox, "Could not save your cart. Please try again.");
            return;
        }

        hideError(errorBox);
        window.dispatchEvent(new Event("cart:updated"));
        buyButton.textContent = "Added to cart";
    });

    item.append(image, title, medium, price, buyButton);
    return item;
}

// Shows the given artworks inside the list
export function renderArtworks(artworks, list) {
    list.innerHTML = "";
    artworks.forEach((artwork) => {
        list.appendChild(createArtworkCard(artwork));
    });
}

// Adds one option per unique medium to the filter dropdown
export function populateMediumFilter(artworks, select) {
    const mediums = [...new Set(artworks.map((artwork) => artwork.medium))].sort();

    mediums.forEach((medium) => {
        const option = document.createElement("option");
        option.value = medium;
        option.textContent = medium;
        select.appendChild(option);
    });
}

// Updates the page label and enables or disables the buttons
export function updatePagination(elements, totalPages) {
    elements.pageInfo.textContent = `Page ${state.currentPage} of ${totalPages}`;
    elements.prevButton.disabled = state.currentPage <= 1;
    elements.nextButton.disabled = state.currentPage >= totalPages;
}

// Recalculates the visible list and updates the whole page
export function refresh(elements) {
    const filtered = filterArtworks(state.artworks, state.searchText, state.medium);
    const visible = sortArtworks(filtered, state.sortBy);
    const totalPages = getPageCount(visible.length, PAGE_SIZE);

    // Keep the current page inside the valid range (for example, after a filter)
    if (state.currentPage > totalPages) {
        state.currentPage = totalPages;
    }

    const pageItems = getPageItems(visible, state.currentPage, PAGE_SIZE);
    renderArtworks(pageItems, elements.list);
    updatePagination(elements, totalPages);

    const from = visible.length === 0 ? 0 : (state.currentPage - 1) * PAGE_SIZE + 1;
    const to = (state.currentPage - 1) * PAGE_SIZE + pageItems.length;
    elements.count.textContent = `Showing ${from}-${to} of ${visible.length} works`;
}

// Connects the controls to the state and loads the data
export async function init() {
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
    } catch {
        showError(elements.errorBox, "Could not load artworks. Please try again later.");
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

// Start the page only when its elements exist (tests import this file without a page)
if (document.querySelector(".works__list")) {
    init();
}
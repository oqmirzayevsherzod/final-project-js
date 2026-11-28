import { fetchJson } from "./api.js";

const DATA_URL = "data/artworks.json";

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

// Shows all artworks inside the list
function renderArtworks(artworks, list) {
    list.innerHTML = "";
    artworks.forEach((artwork) => {
        list.appendChild(createArtworkCard(artwork));
    });
}

// Loads data and shows it, or shows an error message
async function init() {
    const list = document.querySelector(".works__list");
    const errorBox = document.querySelector(".works__error");

    try {
        const artworks = await fetchJson(DATA_URL);
        renderArtworks(artworks, list);
    } catch (error) {
        errorBox.textContent = "Could not load artworks. Please try again later.";
        errorBox.hidden = false;
    }
}

init();
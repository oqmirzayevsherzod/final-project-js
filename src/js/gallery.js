import { fetchJson } from "./api.js";
import { showError } from "./ui.js";

const DATA_URL = "data/artworks.json";

// Creates one gallery tile: an image with a caption on top
export function createGalleryItem(artwork) {
    const item = document.createElement("figure");
    item.className = "gallery__item";

    const image = document.createElement("img");
    image.className = "gallery__image";
    image.src = artwork.image;
    image.alt = artwork.title;
    image.loading = "lazy";

    const caption = document.createElement("figcaption");
    caption.className = "gallery__caption";
    caption.textContent = artwork.title;

    item.append(image, caption);
    return item;
}

// Loads the artworks, shows them as tiles, and connects the fit option
export async function init() {
    const section = document.querySelector(".gallery");
    const list = document.querySelector(".gallery__list");
    const fitSelect = document.querySelector(".gallery__fit");
    const errorBox = document.querySelector(".gallery__error");

    try {
        const artworks = await fetchJson(DATA_URL);
        artworks.forEach((artwork) => {
            list.appendChild(createGalleryItem(artwork));
        });
    } catch {
        showError(errorBox, "Could not load gallery images. Please try again later.");
        return;
    }

    // Adds or removes the --fit modifier class, which changes how images are sized
    fitSelect.addEventListener("change", (event) => {
        section.classList.toggle("gallery--fit", event.target.value === "fit");
    });
}

// Start the page only when its elements exist (tests import this file without a page)
if (document.querySelector(".gallery__list")) {
    init();
}
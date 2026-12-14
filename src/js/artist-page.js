import { fetchJson } from "./api.js";
import { formatArtistData } from "./artist.js";
import { showError } from "./ui.js";

const DATA_URL = "data/artist.json";

export async function initArtistPage() {
    const fields = document.querySelectorAll("[data-artist-field]");

    if (fields.length === 0) {
        return;
    }

    const errorBox = document.querySelector(".artist__error, .contacts__error");

    try {
        const artist = formatArtistData(await fetchJson(DATA_URL));

        fields.forEach((field) => {
            field.textContent = artist[field.dataset.artistField];
        });

        document.querySelector("[data-artist-details]").hidden = false;
    } catch {
        showError(errorBox, "Could not load artist information. Please try again later.");
    }
}

if (document.querySelector("[data-artist-field]")) {
    initArtistPage();
}

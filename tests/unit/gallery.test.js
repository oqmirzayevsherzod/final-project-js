import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createGalleryItem, init } from "../../src/js/gallery.js";

// Creates fake artworks, similar to the real JSON file
function makeArtworks(count) {
    return Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        title: `Artwork ${index + 1}`,
        medium: "Oil on canvas",
        price: 100,
        image: `https://example.com/${index + 1}.jpg`,
    }));
}

// Makes fetch return the given data, so no real network request is sent
function stubFetchSuccess(data) {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
        ok: true,
        json: async () => data,
    }));
}

// Makes fetch fail, to test the error message
function stubFetchFailure() {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network error")));
}

// Builds the same elements that gallery.html has
function buildPage() {
    document.body.innerHTML = `
    <section class="gallery">
      <p class="gallery__error" hidden></p>
      <select class="gallery__fit">
        <option value="crop">Fill the square (crop)</option>
        <option value="fit">Show whole image</option>
      </select>
      <ul class="gallery__list"></ul>
    </section>
  `;
}

beforeEach(() => {
    buildPage();
});

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("createGalleryItem", () => {
    it("builds a figure with an image and a caption", () => {
        const item = createGalleryItem(makeArtworks(1)[0]);

        expect(item.tagName).toBe("FIGURE");
        expect(item.querySelector("img").alt).toBe("Artwork 1");
        expect(item.querySelector("figcaption").textContent).toBe("Artwork 1");
    });
});

describe("gallery init", () => {
    it("renders one tile for each artwork", async () => {
        stubFetchSuccess(makeArtworks(12));

        await init();

        expect(document.querySelectorAll(".gallery__item").length).toBe(12);
    });

    it("adds the --fit modifier when 'Show whole image' is selected", async () => {
        stubFetchSuccess(makeArtworks(3));
        await init();

        const section = document.querySelector(".gallery");
        const select = document.querySelector(".gallery__fit");

        select.value = "fit";
        select.dispatchEvent(new Event("change"));
        expect(section.classList.contains("gallery--fit")).toBe(true);

        select.value = "crop";
        select.dispatchEvent(new Event("change"));
        expect(section.classList.contains("gallery--fit")).toBe(false);
    });

    it("shows an error message when loading fails", async () => {
        vi.spyOn(console, "error").mockImplementation(() => {});
        stubFetchFailure();

        await init();

        const errorBox = document.querySelector(".gallery__error");
        expect(errorBox.hidden).toBe(false);
        expect(errorBox.textContent).toContain("Could not load gallery images");
    });
});
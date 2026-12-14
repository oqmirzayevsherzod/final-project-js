import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
    state,
    createArtworkCard,
    renderArtworks,
    populateMediumFilter,
    updatePagination,
    refresh,
    init,
} from "../../src/js/main.js";

// Creates fake artworks, similar to the real JSON file
function makeArtworks(count) {
    return Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        title: `Artwork ${index + 1}`,
        medium: index % 2 === 0 ? "Oil on canvas" : "Watercolor",
        price: 100 + index,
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

// Builds the same elements that index.html has
function buildPage() {
    document.body.innerHTML = `
    <p class="works__error" hidden></p>
    <input class="works__search" type="search">
    <select class="works__medium-filter"><option value="all">All mediums</option></select>
    <select class="works__sort"><option value="default">Default</option></select>
    <p class="works__count"></p>
    <ul class="works__list"></ul>
    <button class="pagination__button pagination__button--prev" type="button">Previous</button>
    <span class="pagination__info"></span>
    <button class="pagination__button pagination__button--next" type="button">Next</button>
  `;
}

// Collects the elements the same way init() does
function getElements() {
    return {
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
}

// Puts the shared state back to its starting values
function resetState() {
    state.artworks = [];
    state.searchText = "";
    state.medium = "all";
    state.sortBy = "default";
    state.currentPage = 1;
}

beforeEach(() => {
    buildPage();
    resetState();
});

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("createArtworkCard", () => {
    it("builds a list item with the image, title, medium and price", () => {
        const card = createArtworkCard(makeArtworks(1)[0]);

        expect(card.tagName).toBe("LI");
        expect(card.querySelector("img").src).toBe("https://example.com/1.jpg");
        expect(card.querySelector("h3").textContent).toBe("Artwork 1");
        expect(card.querySelector(".works__price").textContent).toBe("$100");
        expect(card.querySelector(".works__buy-button").textContent).toBe("Buy");
        expect(card.querySelector(".works__buy-button").type).toBe("button");
    });
});

describe("renderArtworks", () => {
    it("adds one item per artwork and removes the old items", () => {
        const list = document.querySelector(".works__list");

        renderArtworks(makeArtworks(3), list);
        expect(list.children.length).toBe(3);

        renderArtworks(makeArtworks(2), list);
        expect(list.children.length).toBe(2);
    });
});

describe("populateMediumFilter", () => {
    it("adds one option per unique medium, sorted, after 'All mediums'", () => {
        const select = document.querySelector(".works__medium-filter");

        populateMediumFilter(makeArtworks(4), select);

        expect(select.options.length).toBe(3);
        expect(select.options[1].value).toBe("Oil on canvas");
        expect(select.options[2].value).toBe("Watercolor");
    });
});

describe("updatePagination", () => {
    it("disables Previous on the first page", () => {
        const elements = getElements();
        state.currentPage = 1;

        updatePagination(elements, 2);

        expect(elements.prevButton.disabled).toBe(true);
        expect(elements.nextButton.disabled).toBe(false);
        expect(elements.pageInfo.textContent).toBe("Page 1 of 2");
    });

    it("disables Next on the last page", () => {
        const elements = getElements();
        state.currentPage = 2;

        updatePagination(elements, 2);

        expect(elements.prevButton.disabled).toBe(false);
        expect(elements.nextButton.disabled).toBe(true);
    });
});

describe("refresh", () => {
    it("shows the first 10 items and the count text", () => {
        state.artworks = makeArtworks(12);

        refresh(getElements());

        expect(document.querySelector(".works__list").children.length).toBe(10);
        expect(document.querySelector(".works__count").textContent).toBe(
            "Showing 1-10 of 12 works"
        );
    });

    it("shows the remaining items on page 2", () => {
        state.artworks = makeArtworks(12);
        state.currentPage = 2;

        refresh(getElements());

        expect(document.querySelector(".works__list").children.length).toBe(2);
        expect(document.querySelector(".works__count").textContent).toBe(
            "Showing 11-12 of 12 works"
        );
    });

    it("shows zero items when there are no artworks", () => {
        state.artworks = [];

        refresh(getElements());

        expect(document.querySelector(".works__list").children.length).toBe(0);
        expect(document.querySelector(".works__count").textContent).toBe(
            "Showing 0-0 of 0 works"
        );
    });

    it("moves the current page back into range when it is too large", () => {
        state.artworks = makeArtworks(12);
        state.currentPage = 5;

        refresh(getElements());

        expect(state.currentPage).toBe(2);
    });
});

describe("init", () => {
    it("loads the artworks and renders the first page", async () => {
        stubFetchSuccess(makeArtworks(12));

        await init();

        expect(document.querySelector(".works__list").children.length).toBe(10);
        expect(document.querySelector(".works__medium-filter").options.length).toBe(3);
    });

    it("goes to the next page when Next is clicked", async () => {
        stubFetchSuccess(makeArtworks(12));
        await init();

        document.querySelector(".pagination__button--next").click();

        expect(document.querySelector(".works__list").children.length).toBe(2);
        expect(document.querySelector(".pagination__info").textContent).toBe("Page 2 of 2");
    });

    it("filters the list when the search text changes", async () => {
        stubFetchSuccess(makeArtworks(12));
        await init();

        const search = document.querySelector(".works__search");
        search.value = "Artwork 1";
        search.dispatchEvent(new Event("input"));

        // "Artwork 1", "Artwork 10", "Artwork 11", "Artwork 12"
        expect(document.querySelector(".works__list").children.length).toBe(4);
    });

    it("shows an error message when loading fails", async () => {
        vi.spyOn(console, "error").mockImplementation(() => {});
        stubFetchFailure();

        await init();

        const errorBox = document.querySelector(".works__error");
        expect(errorBox.hidden).toBe(false);
        expect(errorBox.textContent).toContain("Could not load artworks");
    });
});
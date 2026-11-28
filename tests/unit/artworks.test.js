import { describe, it, expect } from "vitest";
import {
    filterArtworks,
    sortArtworks,
    getPageCount,
    getPageItems,
} from "../../src/js/artworks.js";

// Sample data used by all tests
const sample = [
    { id: 1, title: "Blue Horizon", medium: "Oil on canvas", price: 450 },
    { id: 2, title: "City Lights", medium: "Acrylic on canvas", price: 320 },
    { id: 3, title: "Silent Garden", medium: "Watercolor", price: 180 },
    { id: 4, title: "Morning Mist", medium: "Oil on canvas", price: 520 },
];

describe("filterArtworks", () => {
    it("returns all artworks when search is empty and medium is all", () => {
        expect(filterArtworks(sample, "", "all")).toHaveLength(4);
    });

    it("filters by title, ignoring letter case", () => {
        const result = filterArtworks(sample, "city", "all");

        expect(result).toHaveLength(1);
        expect(result[0].title).toBe("City Lights");
    });

    it("ignores extra spaces around the search text", () => {
        const result = filterArtworks(sample, "  silent  ", "all");

        expect(result).toHaveLength(1);
    });

    it("filters by medium", () => {
        const result = filterArtworks(sample, "", "Oil on canvas");

        expect(result).toHaveLength(2);
        expect(result.every((item) => item.medium === "Oil on canvas")).toBe(true);
    });

    it("combines search and medium filters", () => {
        const result = filterArtworks(sample, "morning", "Oil on canvas");

        expect(result).toHaveLength(1);
        expect(result[0].title).toBe("Morning Mist");
    });

    it("returns an empty array when nothing matches", () => {
        expect(filterArtworks(sample, "xyz", "all")).toEqual([]);
    });
});

describe("sortArtworks", () => {
    it("sorts by price from low to high", () => {
        const result = sortArtworks(sample, "price-asc");

        expect(result.map((item) => item.price)).toEqual([180, 320, 450, 520]);
    });

    it("sorts by price from high to low", () => {
        const result = sortArtworks(sample, "price-desc");

        expect(result.map((item) => item.price)).toEqual([520, 450, 320, 180]);
    });

    it("sorts by title from A to Z", () => {
        const result = sortArtworks(sample, "title-asc");

        expect(result[0].title).toBe("Blue Horizon");
        expect(result[3].title).toBe("Silent Garden");
    });

    it("keeps the original order for the default option", () => {
        const result = sortArtworks(sample, "default");

        expect(result.map((item) => item.id)).toEqual([1, 2, 3, 4]);
    });

    it("does not change the original array", () => {
        const copy = [...sample];
        sortArtworks(sample, "price-desc");

        expect(sample).toEqual(copy);
    });
});

describe("getPageCount", () => {
    it("returns 2 pages for 12 items with 10 per page", () => {
        expect(getPageCount(12, 10)).toBe(2);
    });

    it("returns 1 page when items fit exactly", () => {
        expect(getPageCount(10, 10)).toBe(1);
    });

    it("returns 1 page when there are no items", () => {
        expect(getPageCount(0, 10)).toBe(1);
    });
});

describe("getPageItems", () => {
    const items = Array.from({ length: 12 }, (_, index) => index + 1);

    it("returns the first 10 items on page 1", () => {
        expect(getPageItems(items, 1, 10)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    it("returns the remaining items on page 2", () => {
        expect(getPageItems(items, 2, 10)).toEqual([11, 12]);
    });

    it("returns an empty array for a page after the last one", () => {
        expect(getPageItems(items, 5, 10)).toEqual([]);
    });
});
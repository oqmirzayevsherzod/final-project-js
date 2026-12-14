import { describe, it, expect } from "vitest";
import { formatArtistData } from "../../src/js/artist.js";

describe("formatArtistData", () => {
    it("formats artist details for display without changing the input", () => {
        const artist = {
            name: "Alex Morgan",
            role: "Artist and Photographer",
            biography: "Creates paintings and photographs.",
            studioCity: "Tashkent, Uzbekistan",
            email: "artist@example.com",
            phone: "+998 90 123 45 67",
        };
        const original = { ...artist };

        expect(formatArtistData(artist)).toEqual({
            name: "Alex Morgan",
            role: "Artist and Photographer",
            biography: "Creates paintings and photographs.",
            studio: "Studio: Tashkent, Uzbekistan",
            email: "Email: artist@example.com",
            phone: "Phone: +998 90 123 45 67",
        });
        expect(artist).toEqual(original);
    });
});

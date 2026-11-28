import { describe, it, expect, vi, afterEach } from "vitest";
import { fetchJson } from "../../src/js/api.js";

describe("fetchJson", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it("returns parsed JSON when the request succeeds", async () => {
        const data = [{ id: 1, title: "Test" }];
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
            ok: true,
            json: async () => data,
        }));

        const result = await fetchJson("data/artworks.json");

        expect(result).toEqual(data);
    });

    it("throws an error when the response is not ok", async () => {
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
            ok: false,
            status: 404,
        }));
        vi.spyOn(console, "error").mockImplementation(() => {});

        await expect(fetchJson("missing.json")).rejects.toThrow(
            "Request failed with status 404"
        );
    });
});
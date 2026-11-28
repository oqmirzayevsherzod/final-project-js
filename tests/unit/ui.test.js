import { describe, it, expect, beforeEach } from "vitest";
import { showError, hideError } from "../../src/js/ui.js";

describe("ui helpers", () => {
    let element;

    beforeEach(() => {
        element = document.createElement("p");
        element.hidden = true;
    });

    it("showError sets the message and makes the element visible", () => {
        showError(element, "Something went wrong");

        expect(element.textContent).toBe("Something went wrong");
        expect(element.hidden).toBe(false);
    });

    it("hideError clears the message and hides the element", () => {
        showError(element, "Something went wrong");
        hideError(element);

        expect(element.textContent).toBe("");
        expect(element.hidden).toBe(true);
    });

    it("does not throw when the element is missing", () => {
        expect(() => showError(null, "Message")).not.toThrow();
        expect(() => hideError(null)).not.toThrow();
    });
});
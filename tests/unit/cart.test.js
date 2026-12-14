import { describe, it, expect } from "vitest";
import {
    addToCart,
    removeFromCart,
    getCartTotal,
    countCartItems,
} from "../../src/js/cart.js";

describe("addToCart", () => {
    it("adds a new artwork with quantity one without changing the input", () => {
        const cart = [];
        const artwork = { id: 1, title: "Blue Horizon", price: 450 };

        const updatedCart = addToCart(cart, artwork);

        expect(updatedCart).toEqual([{ ...artwork, quantity: 1 }]);
        expect(cart).toEqual([]);
        expect(updatedCart).not.toBe(cart);
    });

    it("increases an existing artwork quantity instead of adding a duplicate", () => {
        const cart = [{ id: 1, title: "Blue Horizon", price: 450, quantity: 1 }];

        const updatedCart = addToCart(cart, { id: 1, title: "Blue Horizon", price: 450 });

        expect(updatedCart).toHaveLength(1);
        expect(updatedCart[0].quantity).toBe(2);
        expect(cart[0].quantity).toBe(1);
    });
});

describe("removeFromCart", () => {
    it("returns a new cart without the selected artwork", () => {
        const cart = [
            { id: 1, price: 10, quantity: 1 },
            { id: 2, price: 20, quantity: 1 },
        ];

        const updatedCart = removeFromCart(cart, 1);

        expect(updatedCart).toEqual([{ id: 2, price: 20, quantity: 1 }]);
        expect(cart).toHaveLength(2);
        expect(updatedCart).not.toBe(cart);
    });
});

describe("getCartTotal", () => {
    it("includes each artwork's quantity in the total", () => {
        expect(getCartTotal([
            { id: 1, price: 10, quantity: 2 },
            { id: 2, price: 25, quantity: 1 },
        ])).toBe(45);
    });
});

describe("countCartItems", () => {
    it("counts all quantities in the cart", () => {
        expect(countCartItems([
            { id: 1, price: 10, quantity: 3 },
            { id: 2, price: 25, quantity: 2 },
        ])).toBe(5);
    });
});

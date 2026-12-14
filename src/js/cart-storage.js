const STORAGE_KEY = "artist-portfolio-cart";

// Loads the saved cart, returning an empty cart if storage is unavailable or invalid
export function loadCart() {
    try {
        const storedCart = localStorage.getItem(STORAGE_KEY);

        if (!storedCart) {
            return [];
        }

        const cart = JSON.parse(storedCart);
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        console.error("Could not load the cart:", error);
        return [];
    }
}

// Saves the cart and reports whether the save succeeded
export function saveCart(cart) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        return true;
    } catch (error) {
        console.error("Could not save the cart:", error);
        return false;
    }
}

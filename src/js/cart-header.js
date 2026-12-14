import { countCartItems } from "./cart.js";
import { loadCart } from "./cart-storage.js";

const cartLink = document.querySelector("[data-cart-count]");

function updateCartCount() {
    if (cartLink) {
        cartLink.textContent = `Cart (${countCartItems(loadCart())})`;
    }
}

if (cartLink) {
    updateCartCount();
    window.addEventListener("cart:updated", updateCartCount);
    window.addEventListener("storage", updateCartCount);
}

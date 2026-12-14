import {
    countCartItems,
    getCartTotal,
    removeFromCart,
} from "./cart.js";
import { loadCart, saveCart } from "./cart-storage.js";
import { hideError, showError } from "./ui.js";

const elements = {
    list: document.querySelector(".cart__list"),
    emptyMessage: document.querySelector(".cart__empty"),
    total: document.querySelector(".cart__total"),
    error: document.querySelector(".cart__error"),
    confirmation: document.querySelector(".cart__confirmation"),
    checkout: document.querySelector(".cart__checkout"),
};

let cart = loadCart();

function renderCart() {
    elements.list.innerHTML = "";
    elements.emptyMessage.hidden = cart.length > 0;
    elements.checkout.disabled = cart.length === 0;

    cart.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.className = "cart__item";

        const title = document.createElement("h2");
        title.className = "cart__item-title";
        title.textContent = item.title;

        const price = document.createElement("p");
        price.className = "cart__item-price";
        price.textContent = `Price: $${item.price}`;

        const quantity = document.createElement("p");
        quantity.className = "cart__item-quantity";
        quantity.textContent = `Quantity: ${item.quantity}`;

        const removeButton = document.createElement("button");
        removeButton.className = "cart__remove";
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => {
            const updatedCart = removeFromCart(cart, item.id);

            if (!saveCart(updatedCart)) {
                showError(elements.error, "Could not update your cart. Please try again.");
                return;
            }

            cart = updatedCart;
            hideError(elements.error);
            elements.confirmation.hidden = true;
            window.dispatchEvent(new Event("cart:updated"));
            renderCart();
        });

        listItem.append(title, price, quantity, removeButton);
        elements.list.appendChild(listItem);
    });

    elements.total.textContent = `Total: $${getCartTotal(cart)}`;
    elements.total.dataset.itemCount = String(countCartItems(cart));
}

elements.checkout.addEventListener("click", () => {
    if (!saveCart([])) {
        showError(elements.error, "Could not complete checkout. Please try again.");
        return;
    }

    cart = [];
    hideError(elements.error);
    elements.confirmation.textContent = "Thank you! Your order has been confirmed.";
    elements.confirmation.hidden = false;
    window.dispatchEvent(new Event("cart:updated"));
    renderCart();
});

renderCart();

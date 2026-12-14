// Returns a new cart with the artwork added or its quantity increased
export function addToCart(cart, artwork) {
    const existingItem = cart.find((item) => item.id === artwork.id);

    if (!existingItem) {
        return [...cart, { ...artwork, quantity: 1 }];
    }

    return cart.map((item) => (
        item.id === artwork.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
    ));
}

// Returns a new cart without the item with the given ID
export function removeFromCart(cart, id) {
    return cart.filter((item) => item.id !== id);
}

// Calculates the total price for all items and quantities
export function getCartTotal(cart) {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

// Counts all items, including their quantities
export function countCartItems(cart) {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

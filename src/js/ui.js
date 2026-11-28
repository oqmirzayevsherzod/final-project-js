// Shows an error message inside the given element
export function showError(element, message) {
    if (!element) {
        console.error(message);
        return;
    }

    element.textContent = message;
    element.hidden = false;
}

// Hides the error element and clears its text
export function hideError(element) {
    if (!element) {
        return;
    }

    element.textContent = "";
    element.hidden = true;
}
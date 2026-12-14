const STORAGE_KEY = "artist-portfolio-bookings";

// Loads saved bookings, returning an empty list if storage is unavailable or invalid
export function loadBookings() {
    try {
        const storedBookings = localStorage.getItem(STORAGE_KEY);

        if (!storedBookings) {
            return [];
        }

        const bookings = JSON.parse(storedBookings);
        return Array.isArray(bookings) ? bookings : [];
    } catch (error) {
        console.error("Could not load bookings:", error);
        return [];
    }
}

// Saves bookings and reports whether the save succeeded
export function saveBookings(bookings) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
        return true;
    } catch (error) {
        console.error("Could not save bookings:", error);
        return false;
    }
}

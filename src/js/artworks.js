// Keeps only the artworks whose title matches the search text and whose medium matches the filter
export function filterArtworks(artworks, searchText = "", medium = "all") {
    const search = searchText.trim().toLowerCase();

    return artworks.filter((artwork) => {
        const matchesSearch = artwork.title.toLowerCase().includes(search);
        const matchesMedium = medium === "all" || artwork.medium === medium;
        return matchesSearch && matchesMedium;
    });
}

// Returns a new sorted array. The original array is not changed.
export function sortArtworks(artworks, sortBy = "default") {
    const copy = [...artworks];

    if (sortBy === "price-asc") {
        copy.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
        copy.sort((a, b) => b.price - a.price);
    } else if (sortBy === "title-asc") {
        copy.sort((a, b) => a.title.localeCompare(b.title));
    }

    return copy;
}

// Returns how many pages are needed. There is always at least one page.
export function getPageCount(totalItems, pageSize) {
    return Math.max(1, Math.ceil(totalItems / pageSize));
}

// Returns only the items that belong to the given page (pages start at 1)
export function getPageItems(items, page, pageSize) {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
}
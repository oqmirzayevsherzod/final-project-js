// Formats artist data for display without changing the source object
export function formatArtistData(artist) {
    return {
        name: artist.name,
        role: artist.role,
        biography: artist.biography,
        studio: `Studio: ${artist.studioCity}`,
        email: `Email: ${artist.email}`,
        phone: `Phone: ${artist.phone}`,
    };
}

// Movie data utility functions
import MOVIES, { CATEGORIES } from '@/data/movies';

export function getAllMovies() {
    return MOVIES;
}

export function getMovieById(id) {
    return MOVIES.find(m => m.id === id) || null;
}

export function getMoviesByCategory(category) {
    if (category === 'modern') {
        return MOVIES.filter(m => m.year >= 2015);
    }
    if (category === 'superhit') {
        return MOVIES.filter(m => m.viewCount >= 15000000);
    }
    return MOVIES.filter(m => m.category.toLowerCase() === category.toLowerCase());
}

export function getTrending(limit = 12) {
    return [...MOVIES].sort((a, b) => b.viewCount - a.viewCount).slice(0, limit);
}

export function getRecentlyAdded(limit = 12) {
    return [...MOVIES].sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate)).slice(0, limit);
}

export function getPopularClassics(limit = 12) {
    return MOVIES.filter(m => m.year < 2010).sort((a, b) => b.viewCount - a.viewCount).slice(0, limit);
}

export function searchMovies(query) {
    const q = query.toLowerCase();
    return MOVIES.filter(m =>
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        (m.cast && m.cast.some(c => c.toLowerCase().includes(q))) ||
        String(m.year).includes(q) ||
        m.channel.toLowerCase().includes(q)
    );
}

export function filterMovies({ genre, sortBy, durationFilter }) {
    let results = [...MOVIES];

    if (genre && genre !== 'all') {
        results = results.filter(m => m.category.toLowerCase() === genre.toLowerCase());
    }

    if (durationFilter) {
        if (durationFilter === 'short') {
            results = results.filter(m => {
                const mins = parseDuration(m.duration);
                return mins < 120;
            });
        } else if (durationFilter === 'long') {
            results = results.filter(m => {
                const mins = parseDuration(m.duration);
                return mins >= 120;
            });
        }
    }

    if (sortBy) {
        switch (sortBy) {
            case 'views':
                results.sort((a, b) => b.viewCount - a.viewCount);
                break;
            case 'recent':
                results.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
                break;
            case 'oldest':
                results.sort((a, b) => a.year - b.year);
                break;
            case 'rating':
                results.sort((a, b) => b.rating - a.rating);
                break;
            default:
                break;
        }
    }

    return results;
}

export function getRelatedMovies(movieId, limit = 8) {
    const movie = getMovieById(movieId);
    if (!movie) return [];
    return MOVIES
        .filter(m => m.id !== movieId && m.category === movie.category)
        .sort((a, b) => b.viewCount - a.viewCount)
        .slice(0, limit);
}

export function getCategories() {
    return CATEGORIES;
}

export function formatViewCount(count) {
    if (count >= 1000000) {
        return (count / 1000000).toFixed(1) + 'M';
    }
    if (count >= 1000) {
        return (count / 1000).toFixed(0) + 'K';
    }
    return count.toString();
}

export function parseDuration(durationStr) {
    const parts = durationStr.split(':').map(Number);
    if (parts.length === 3) return parts[0] * 60 + parts[1];
    if (parts.length === 2) return parts[0];
    return 0;
}

export function formatDuration(durationStr) {
    const parts = durationStr.split(':');
    if (parts.length === 3) {
        return `${parts[0]}h ${parts[1]}m`;
    }
    return durationStr;
}

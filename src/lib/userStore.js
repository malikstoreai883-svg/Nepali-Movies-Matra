// localStorage-based user store for profiles, watchlist, and watch history

const STORAGE_KEYS = {
    PROFILES: 'nmm_profiles',
    ACTIVE_PROFILE: 'nmm_active_profile',
    WATCHLIST: 'nmm_watchlist',
    WATCH_HISTORY: 'nmm_watch_history',
    WATCH_PROGRESS: 'nmm_watch_progress',
    THEME: 'nmm_theme',
};

function getItem(key, fallback = null) {
    if (typeof window === 'undefined') return fallback;
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
    } catch {
        return fallback;
    }
}

function setItem(key, value) {
    if (typeof window === 'undefined') return;
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn('localStorage write failed:', e);
    }
}

// Profiles
export function getProfiles() {
    return getItem(STORAGE_KEYS.PROFILES, [
        { id: '1', name: 'User 1', avatar: '😎', color: '#E50914' },
        { id: '2', name: 'User 2', avatar: '🎬', color: '#4ECDC4' },
    ]);
}

export function setProfiles(profiles) {
    setItem(STORAGE_KEYS.PROFILES, profiles);
}

export function getActiveProfile() {
    return getItem(STORAGE_KEYS.ACTIVE_PROFILE, null);
}

export function setActiveProfile(profile) {
    setItem(STORAGE_KEYS.ACTIVE_PROFILE, profile);
}

// Watchlist
export function getWatchlist() {
    return getItem(STORAGE_KEYS.WATCHLIST, []);
}

export function addToWatchlist(movieId) {
    const list = getWatchlist();
    if (!list.includes(movieId)) {
        setItem(STORAGE_KEYS.WATCHLIST, [...list, movieId]);
    }
}

export function removeFromWatchlist(movieId) {
    const list = getWatchlist();
    setItem(STORAGE_KEYS.WATCHLIST, list.filter(id => id !== movieId));
}

export function isInWatchlist(movieId) {
    return getWatchlist().includes(movieId);
}

export function toggleWatchlist(movieId) {
    if (isInWatchlist(movieId)) {
        removeFromWatchlist(movieId);
        return false;
    } else {
        addToWatchlist(movieId);
        return true;
    }
}

// Watch History
export function getWatchHistory() {
    return getItem(STORAGE_KEYS.WATCH_HISTORY, []);
}

export function addToWatchHistory(movieId) {
    let history = getWatchHistory();
    history = history.filter(h => h.movieId !== movieId);
    history.unshift({ movieId, timestamp: Date.now() });
    if (history.length > 50) history = history.slice(0, 50);
    setItem(STORAGE_KEYS.WATCH_HISTORY, history);
}

// Watch Progress
export function getWatchProgress(movieId) {
    const progress = getItem(STORAGE_KEYS.WATCH_PROGRESS, {});
    return progress[movieId] || 0;
}

export function setWatchProgress(movieId, seconds) {
    const progress = getItem(STORAGE_KEYS.WATCH_PROGRESS, {});
    progress[movieId] = seconds;
    setItem(STORAGE_KEYS.WATCH_PROGRESS, progress);
}

// Theme
export function getTheme() {
    return getItem(STORAGE_KEYS.THEME, 'dark');
}

export function setTheme(theme) {
    setItem(STORAGE_KEYS.THEME, theme);
}

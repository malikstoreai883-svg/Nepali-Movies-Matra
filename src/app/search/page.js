'use client';
import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import { searchMovies, filterMovies, getAllMovies, getCategories } from '@/lib/movies';
import MovieCard from '@/components/MovieCard';
import styles from './page.module.css';

function SearchContent() {
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get('q') || '';

    const [query, setQuery] = useState(initialQuery);
    const [genre, setGenre] = useState('all');
    const [sortBy, setSortBy] = useState('views');
    const [showFilters, setShowFilters] = useState(false);

    const categories = getCategories();

    const results = useMemo(() => {
        if (query.trim()) {
            let found = searchMovies(query);
            if (genre !== 'all') {
                found = found.filter(m => m.category.toLowerCase() === genre);
            }
            if (sortBy === 'views') found.sort((a, b) => b.viewCount - a.viewCount);
            if (sortBy === 'recent') found.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
            if (sortBy === 'oldest') found.sort((a, b) => a.year - b.year);
            if (sortBy === 'rating') found.sort((a, b) => b.rating - a.rating);
            return found;
        }
        return filterMovies({ genre: genre !== 'all' ? genre : undefined, sortBy });
    }, [query, genre, sortBy]);

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    {query ? `Results for "${query}"` : 'Browse All Movies'}
                </h1>
                <p className={styles.subtitle}>
                    {results.length} movie{results.length !== 1 ? 's' : ''} found
                </p>
            </div>

            <div className={styles.searchBar}>
                <FiSearch className={styles.searchIcon} size={20} />
                <input
                    type="text"
                    placeholder="Search movies, actors, genres..."
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    className={styles.searchInput}
                />
                {query && (
                    <button className={styles.clearBtn} onClick={() => setQuery('')}>
                        <FiX size={18} />
                    </button>
                )}
                <button
                    className={`${styles.filterToggle} ${showFilters ? styles.active : ''}`}
                    onClick={() => setShowFilters(!showFilters)}
                >
                    <FiFilter size={18} />
                    Filters
                </button>
            </div>

            {showFilters && (
                <div className={styles.filters}>
                    <div className={styles.filterGroup}>
                        <label className={styles.filterLabel}>Genre</label>
                        <select
                            value={genre}
                            onChange={e => setGenre(e.target.value)}
                            className={styles.select}
                        >
                            <option value="all">All Genres</option>
                            {categories.map(cat => (
                                <option key={cat.slug} value={cat.slug}>
                                    {cat.icon} {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <label className={styles.filterLabel}>Sort By</label>
                        <select
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value)}
                            className={styles.select}
                        >
                            <option value="views">Most Viewed</option>
                            <option value="recent">Recently Uploaded</option>
                            <option value="oldest">Oldest First</option>
                            <option value="rating">Highest Rated</option>
                        </select>
                    </div>
                </div>
            )}

            <div className={styles.grid}>
                {results.map((movie, i) => (
                    <MovieCard key={movie.id} movie={movie} index={i} />
                ))}
            </div>

            {results.length === 0 && (
                <div className={styles.empty}>
                    <p className={styles.emptyEmoji}>🎬</p>
                    <h2>No movies found</h2>
                    <p>Try adjusting your search or filters.</p>
                </div>
            )}
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className={styles.page}><div className={styles.header}><h1 className={styles.title}>Loading...</h1></div></div>}>
            <SearchContent />
        </Suspense>
    );
}

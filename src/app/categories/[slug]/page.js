'use client';
import { useParams } from 'next/navigation';
import { getMoviesByCategory, getCategories, getAllMovies } from '@/lib/movies';
import MovieCard from '@/components/MovieCard';
import styles from './page.module.css';

export default function CategoryPage() {
    const { slug } = useParams();
    const categories = getCategories();
    const category = categories.find(c => c.slug === slug);

    let movies;
    if (slug === 'modern') {
        movies = getAllMovies().filter(m => m.year >= 2015);
    } else if (slug === 'superhit') {
        movies = getAllMovies().filter(m => m.viewCount >= 15000000);
    } else {
        movies = getMoviesByCategory(slug);
    }

    const catName = category ? category.name : slug.charAt(0).toUpperCase() + slug.slice(1);
    const catIcon = category ? category.icon : '🎬';

    return (
        <div className={styles.page}>
            <div className={styles.header} style={{ '--cat-color': category?.color || 'var(--color-accent)' }}>
                <span className={styles.icon}>{catIcon}</span>
                <div>
                    <h1 className={styles.title}>{catName}</h1>
                    <p className={styles.subtitle}>{movies.length} movie{movies.length !== 1 ? 's' : ''}</p>
                </div>
            </div>

            <div className={styles.grid}>
                {movies.map((movie, i) => (
                    <MovieCard key={movie.id} movie={movie} index={i} />
                ))}
            </div>

            {movies.length === 0 && (
                <div className={styles.empty}>
                    <p>No movies found in this category.</p>
                </div>
            )}
        </div>
    );
}

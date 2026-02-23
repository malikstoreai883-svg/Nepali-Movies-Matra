'use client';
import { getTrending } from '@/lib/movies';
import MovieCard from '@/components/MovieCard';
import { FiTrendingUp } from 'react-icons/fi';
import styles from './page.module.css';

export default function TrendingPage() {
    const trending = getTrending(36);

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <FiTrendingUp size={32} className={styles.headerIcon} />
                <div>
                    <h1 className={styles.title}>Trending Now</h1>
                    <p className={styles.subtitle}>Most viewed Nepali movies</p>
                </div>
            </div>

            <div className={styles.grid}>
                {trending.map((movie, i) => (
                    <div key={movie.id} className={styles.ranked}>
                        <span className={styles.rank}>#{i + 1}</span>
                        <MovieCard movie={movie} index={i} />
                    </div>
                ))}
            </div>
        </div>
    );
}

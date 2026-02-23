'use client';
import Link from 'next/link';
import { getCategories, getMoviesByCategory, getAllMovies } from '@/lib/movies';
import styles from './page.module.css';

export default function CategoriesPage() {
    const categories = getCategories();

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <h1 className={styles.title}>Browse by Category</h1>
                <p className={styles.subtitle}>Explore Nepali movies across all genres</p>
            </div>

            <div className={styles.grid}>
                {categories.map((cat, i) => {
                    const movies = cat.slug === 'modern'
                        ? getAllMovies().filter(m => m.year >= 2015)
                        : cat.slug === 'superhit'
                            ? getAllMovies().filter(m => m.viewCount >= 15000000)
                            : getMoviesByCategory(cat.slug);
                    const count = movies.length;
                    const previewThumbs = movies.slice(0, 3);

                    return (
                        <Link
                            href={`/categories/${cat.slug}`}
                            key={cat.slug}
                            className={styles.card}
                            style={{
                                animationDelay: `${i * 0.08}s`,
                                '--cat-color': cat.color,
                            }}
                        >
                            <div className={styles.cardThumbs}>
                                {previewThumbs.map((movie, idx) => (
                                    <img
                                        key={movie.id}
                                        src={movie.thumbnail}
                                        alt=""
                                        className={styles.thumb}
                                        style={{ zIndex: 3 - idx, left: `${idx * 30}px` }}
                                        loading="lazy"
                                    />
                                ))}
                                <div className={styles.thumbOverlay} />
                            </div>

                            <div className={styles.cardContent}>
                                <span className={styles.icon}>{cat.icon}</span>
                                <h3 className={styles.cardTitle}>{cat.name}</h3>
                                <span className={styles.count}>{count} movie{count !== 1 ? 's' : ''}</span>
                            </div>

                            <div className={styles.cardGlow} />
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}

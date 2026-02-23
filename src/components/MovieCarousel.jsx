'use client';
import { useRef } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import MovieCard from './MovieCard';
import styles from './MovieCarousel.module.css';

export default function MovieCarousel({ title, movies, compact = false }) {
    const scrollRef = useRef(null);

    const scroll = (dir) => {
        if (!scrollRef.current) return;
        const amount = dir === 'left' ? -400 : 400;
        scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    };

    if (!movies || movies.length === 0) return null;

    return (
        <section className={styles.carousel}>
            <div className={styles.header}>
                <h2 className="section-title">{title}</h2>
                <div className={styles.arrows}>
                    <button
                        className={styles.arrowBtn}
                        onClick={() => scroll('left')}
                        aria-label="Scroll left"
                    >
                        <FiChevronLeft size={20} />
                    </button>
                    <button
                        className={styles.arrowBtn}
                        onClick={() => scroll('right')}
                        aria-label="Scroll right"
                    >
                        <FiChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className={styles.track} ref={scrollRef}>
                {movies.map((movie, i) => (
                    <MovieCard key={movie.id} movie={movie} index={i} compact={compact} />
                ))}
            </div>
        </section>
    );
}

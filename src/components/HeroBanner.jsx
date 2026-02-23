'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiSearch, FiPlay } from 'react-icons/fi';
import styles from './HeroBanner.module.css';

export default function HeroBanner() {
    const [query, setQuery] = useState('');
    const router = useRouter();

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query.trim())}`);
        }
    };

    return (
        <section className={styles.hero}>
            <div className={styles.bgGrid}>
                {/* movie poster collage cells */}
                {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className={styles.bgCell} style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
            </div>
            <div className={styles.overlay} />
            <div className={styles.vignetteTop} />
            <div className={styles.vignetteBottom} />

            <div className={styles.content}>
                <div className={styles.badge}>
                    <span className={styles.live} /> Streaming Now
                </div>

                <h1 className={styles.title}>
                    Unlimited <span className={styles.accent}>Nepali Movies</span>,<br />
                    All Free
                </h1>

                <p className={styles.subtitle}>
                    Watch Nepali movies directly inside the app — no redirects, no ads, no subscriptions.
                </p>

                <form className={styles.searchBox} onSubmit={handleSearch}>
                    <FiSearch className={styles.searchIcon} size={20} />
                    <input
                        type="text"
                        placeholder="Search for movies, actors, genres..."
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        className={styles.searchInput}
                    />
                    <button type="submit" className={styles.searchBtn}>
                        <FiSearch size={16} />
                        Search
                    </button>
                </form>

                <div className={styles.stats}>
                    <div className={styles.stat}>
                        <span className={styles.statNum}>300</span>
                        <span className={styles.statLabel}>Movies</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                        <span className={styles.statNum}>9</span>
                        <span className={styles.statLabel}>Categories</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                        <span className={styles.statNum}>100%</span>
                        <span className={styles.statLabel}>Free</span>
                    </div>
                </div>
            </div>

            <div className={styles.scrollIndicator}>
                <div className={styles.scrollLine} />
            </div>
        </section>
    );
}

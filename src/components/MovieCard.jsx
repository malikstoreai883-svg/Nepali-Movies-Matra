'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FiPlay, FiPlus, FiCheck, FiEye, FiClock } from 'react-icons/fi';
import { formatViewCount, formatDuration } from '@/lib/movies';
import styles from './MovieCard.module.css';

export default function MovieCard({ movie, index = 0, compact = false }) {
    const [isHovered, setIsHovered] = useState(false);

    const [imgError, setImgError] = useState(false);
    const thumbnailUrl = `https://img.youtube.com/vi/${movie.videoId}/hqdefault.jpg`;

    const handleImageLoad = (e) => {
        // YouTube returns a 120x90 "grey placeholder" image when a thumbnail is missing 
        // but still returns a 200 OK status. naturalWidth check detects this.
        if (e.target.naturalWidth === 120 && e.target.naturalHeight === 90) {
            setImgError(true);
        }
    };

    return (
        <Link
            href={`/movie/${movie.id}`}
            className={`${styles.card} ${compact ? styles.compact : ''}`}
            style={{ animationDelay: `${index * 0.05}s` }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className={styles.thumbnailWrap}>
                {!imgError ? (
                    <img
                        src={thumbnailUrl}
                        alt={movie.title}
                        className={styles.thumbnail}
                        loading="lazy"
                        onLoad={handleImageLoad}
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <div className={styles.placeholderImg}>
                        <span>{movie.title[0]}</span>
                        <div className={styles.placeholderText}>No Poster</div>
                    </div>
                )}
                <div className={styles.overlay}>
                    <div className={styles.playBtn}>
                        <FiPlay size={24} fill="white" />
                    </div>
                </div>

                {/* Duration badge */}
                <span className={styles.durationBadge}>
                    <FiClock size={10} />
                    {formatDuration(movie.duration)}
                </span>

                {/* Category badge */}
                <span className={styles.categoryBadge}>
                    {movie.category}
                </span>
            </div>

            <div className={styles.info}>
                <h3 className={styles.title}>{movie.title}</h3>
                <div className={styles.meta}>
                    <span className={styles.year}>{movie.year}</span>
                    <span className={styles.dot}>•</span>
                    <span className={styles.views}>
                        <FiEye size={12} />
                        {formatViewCount(movie.viewCount)}
                    </span>
                </div>

                {!compact && isHovered && (
                    <p className={styles.desc}>
                        {movie.description.length > 100
                            ? movie.description.slice(0, 100) + '...'
                            : movie.description}
                    </p>
                )}

                {!compact && (
                    <div className={styles.rating}>
                        <span className={styles.ratingStars}>
                            {'★'.repeat(Math.round(movie.rating))}
                            {'☆'.repeat(5 - Math.round(movie.rating))}
                        </span>
                        <span className={styles.ratingNum}>{movie.rating}</span>
                    </div>
                )}
            </div>
        </Link>
    );
}

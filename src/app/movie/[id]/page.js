'use client';
import { useParams } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';
import { FiHeart, FiShare2, FiCalendar, FiEye, FiClock, FiUser, FiPlay } from 'react-icons/fi';
import { getMovieById, getRelatedMovies, formatViewCount, formatDuration } from '@/lib/movies';
import { toggleWatchlist, isInWatchlist, addToWatchHistory } from '@/lib/userStore';
import MovieCarousel from '@/components/MovieCarousel';
import styles from './page.module.css';

export default function MoviePage() {
    const params = useParams();
    const movie = getMovieById(params.id);
    const [inWatchlist, setInWatchlist] = useState(false);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        if (movie) {
            setInWatchlist(isInWatchlist(movie.id));
            addToWatchHistory(movie.id);
        }
    }, [movie]);

    const handleToggleWatchlist = useCallback(() => {
        if (movie) {
            const result = toggleWatchlist(movie.id);
            setInWatchlist(result);
        }
    }, [movie]);

    if (!movie) {
        return (
            <div className={styles.notFound}>
                <h1>Movie not found</h1>
                <p>The movie you are looking for does not exist.</p>
            </div>
        );
    }

    const related = getRelatedMovies(movie.id, 8);

    return (
        <div className={styles.page}>
            {/* Hero backdrop */}
            <div className={styles.backdrop}>
                <img
                    src={movie.thumbnail}
                    alt=""
                    className={styles.backdropImg}
                />
                <div className={styles.backdropOverlay} />
            </div>

            <div className={styles.content}>
                {/* Player section */}
                <div className={styles.playerSection}>
                    {playing ? (
                        <div className={styles.playerWrap}>
                            <iframe
                                src={`https://www.youtube.com/embed/${movie.videoId}?autoplay=1&rel=0&modestbranding=1`}
                                title={movie.title}
                                className={styles.player}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    ) : (
                        <div className={styles.playerPreview} onClick={() => setPlaying(true)}>
                            <img
                                src={movie.thumbnail}
                                alt={movie.title}
                                className={styles.previewImg}
                            />
                            <div className={styles.previewOverlay}>
                                <button className={styles.bigPlayBtn}>
                                    <FiPlay size={40} fill="white" />
                                </button>
                                <p className={styles.previewText}>Click to Play</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Movie details */}
                <div className={styles.details}>
                    <div className={styles.detailsMain}>
                        <span className={styles.categoryBadge}>{movie.category}</span>
                        <h1 className={styles.title}>{movie.title}</h1>

                        <div className={styles.metaRow}>
                            <span className={styles.meta}>
                                <FiCalendar size={14} />
                                {movie.year}
                            </span>
                            <span className={styles.meta}>
                                <FiClock size={14} />
                                {formatDuration(movie.duration)}
                            </span>
                            <span className={styles.meta}>
                                <FiEye size={14} />
                                {formatViewCount(movie.viewCount)} views
                            </span>
                            <span className={styles.ratingBadge}>
                                ★ {movie.rating}
                            </span>
                        </div>

                        <p className={styles.description}>{movie.description}</p>

                        {movie.cast && movie.cast.length > 0 && (
                            <div className={styles.cast}>
                                <FiUser size={14} />
                                <span className={styles.castLabel}>Cast:</span>
                                <span className={styles.castList}>{movie.cast.join(', ')}</span>
                            </div>
                        )}

                        <div className={styles.channelInfo}>
                            <span className={styles.channelLabel}>Channel:</span>
                            <span className={styles.channelName}>{movie.channel}</span>
                        </div>
                    </div>

                    <div className={styles.actions}>
                        <button
                            className={`btn btn-primary btn-lg ${styles.playBtnAction}`}
                            onClick={() => setPlaying(true)}
                        >
                            <FiPlay size={20} />
                            {playing ? 'Now Playing' : 'Play Movie'}
                        </button>

                        <button
                            className={`btn btn-secondary ${styles.actionBtn}`}
                            onClick={handleToggleWatchlist}
                        >
                            <FiHeart
                                size={18}
                                fill={inWatchlist ? 'var(--color-accent)' : 'none'}
                                color={inWatchlist ? 'var(--color-accent)' : 'currentColor'}
                            />
                            {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                        </button>

                        <button className={`btn btn-secondary ${styles.actionBtn}`}>
                            <FiShare2 size={18} />
                            Share
                        </button>
                    </div>
                </div>
            </div>

            {/* Related movies */}
            {related.length > 0 && (
                <div className={styles.related}>
                    <MovieCarousel title="More Like This" movies={related} />
                </div>
            )}
        </div>
    );
}

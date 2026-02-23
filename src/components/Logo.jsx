'use client';
import Link from 'next/link';
import styles from './Logo.module.css';

export default function Logo({ size = 'default' }) {
    return (
        <Link href="/" className={`${styles.logo} ${styles[size]}`}>
            <span className={styles.letterN}>N</span>
            <span className={styles.wordmark}>
                <span className={styles.brand}>epali</span>
                <span className={styles.sub}>Movies Matra</span>
            </span>
        </Link>
    );
}

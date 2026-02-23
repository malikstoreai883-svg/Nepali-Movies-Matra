'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiSearch, FiMenu, FiX, FiUser } from 'react-icons/fi';
import Logo from './Logo';
import styles from './Navbar.module.css';

const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/categories', label: 'Categories' },
    { href: '/trending', label: 'Trending' },
    { href: '/search', label: 'Search' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.inner}>
                <Logo />

                <ul className={`${styles.navLinks} ${mobileOpen ? styles.open : ''}`}>
                    {NAV_LINKS.map(link => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={`${styles.link} ${pathname === link.href ? styles.active : ''}`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    <li className={styles.mobileClose}>
                        <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                            <FiX size={24} />
                        </button>
                    </li>
                </ul>

                <div className={styles.rightActions}>
                    <Link href="/search" className={styles.iconBtn} aria-label="Search">
                        <FiSearch size={20} />
                    </Link>
                    <button className={styles.profileBtn} aria-label="Profile">
                        <FiUser size={18} />
                    </button>
                    <button
                        className={styles.hamburger}
                        onClick={() => setMobileOpen(true)}
                        aria-label="Open menu"
                    >
                        <FiMenu size={24} />
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className={styles.overlay} onClick={() => setMobileOpen(false)} />
            )}
        </nav>
    );
}

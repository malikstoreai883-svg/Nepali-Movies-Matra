import Link from 'next/link';
import { FiHeart, FiGithub, FiMail } from 'react-icons/fi';
import Logo from './Logo';
import styles from './Footer.module.css';

const footerLinks = [
    {
        title: 'Browse',
        links: [
            { label: 'Home', href: '/' },
            { label: 'Trending', href: '/trending' },
            { label: 'Categories', href: '/categories' },
            { label: 'Search', href: '/search' },
        ]
    },
    {
        title: 'Categories',
        links: [
            { label: 'Action', href: '/categories/action' },
            { label: 'Comedy', href: '/categories/comedy' },
            { label: 'Romance', href: '/categories/romance' },
            { label: 'Classic', href: '/categories/classic' },
        ]
    },
    {
        title: 'Info',
        links: [
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
        ]
    },
];

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.brand}>
                    <Logo size="small" />
                    <p className={styles.tagline}>
                        Your home for free Nepali movies.
                        <br />Stream anytime, anywhere.
                    </p>
                </div>

                <div className={styles.columns}>
                    {footerLinks.map(col => (
                        <div key={col.title} className={styles.column}>
                            <h4 className={styles.colTitle}>{col.title}</h4>
                            <ul className={styles.colLinks}>
                                {col.links.map(link => (
                                    <li key={link.href}>
                                        <Link href={link.href} className={styles.colLink}>
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.bottom}>
                <p className={styles.copy}>
                    © {new Date().getFullYear()} Nepali Movies Matra. Made with{' '}
                    <FiHeart size={12} className={styles.heart} /> for Nepali cinema.
                </p>
                <p className={styles.legal}>
                    All movies are freely available on YouTube. We do not host any video content.
                </p>
            </div>
        </footer>
    );
}

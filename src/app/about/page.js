import styles from './page.module.css';
import Logo from '@/components/Logo';

export default function AboutPage() {
    return (
        <div className={styles.page}>
            <div className={styles.hero}>
                <Logo size="large" />
                <h1 className={styles.title}>About Nepali Movies Matra</h1>
                <p className={styles.subtitle}>Your home for free Nepali cinema</p>
            </div>

            <div className={styles.content}>
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Our Mission</h2>
                    <p className={styles.text}>
                        Nepali Movies Matra is dedicated to making Nepali cinema accessible to everyone, everywhere.
                        We aggregate freely available Nepali movies from YouTube and present them in a beautiful,
                        easy-to-navigate streaming experience — completely free of charge.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>What We Offer</h2>
                    <div className={styles.features}>
                        <div className={styles.feature}>
                            <span className={styles.featureIcon}>🎬</span>
                            <h3>Curated Collection</h3>
                            <p>Hand-picked selection of the best Nepali movies across all genres.</p>
                        </div>
                        <div className={styles.feature}>
                            <span className={styles.featureIcon}>🆓</span>
                            <h3>100% Free</h3>
                            <p>No subscriptions, no payments. Just press play and enjoy.</p>
                        </div>
                        <div className={styles.feature}>
                            <span className={styles.featureIcon}>📱</span>
                            <h3>Watch Anywhere</h3>
                            <p>Responsive design works perfectly on mobile, tablet, and desktop.</p>
                        </div>
                        <div className={styles.feature}>
                            <span className={styles.featureIcon}>🔒</span>
                            <h3>Legal & Safe</h3>
                            <p>We only embed publicly available YouTube videos. No piracy.</p>
                        </div>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Legal Disclaimer</h2>
                    <p className={styles.text}>
                        Nepali Movies Matra does not host, download, or re-distribute any video content.
                        All movies are streamed directly from YouTube using the official YouTube embed player.
                        We only feature movies that are freely and publicly available on YouTube.
                        If you are a content owner and wish to have your content removed, please contact us.
                    </p>
                </section>
            </div>
        </div>
    );
}

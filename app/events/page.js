import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
    title: 'Events Gallery | Paleswan',
    description: 'Glimpses of our recent events, cultural shows, and community activities.',
};

export default function Events() {
    const events = [
        { id: 1, title: 'Annual Cultural Festival', date: 'March 2024', category: 'Culture' },
        { id: 2, title: 'Youth Tech Workshop', date: 'February 2024', category: 'Technology' },
        { id: 3, title: 'Environment Day Drive', date: 'January 2024', category: 'Environment' },
        { id: 4, title: 'Public Speaking Finale', date: 'December 2023', category: 'Education' },
        { id: 5, title: 'Heritage Walk', date: 'November 2023', category: 'Culture' },
        { id: 6, title: 'Childrens Day Celebration', date: 'November 2023', category: 'Community' },
    ];

    return (
        <div className={styles.eventsContainer}>
            <header className={styles.pageHeader}>
                <div className="container">
                    <h1 className={styles.title}>Events Gallery</h1>
                    <p className={styles.subtitle}>Moments of impact and joy</p>
                </div>
            </header>

            <section className="section">
                <div className="container">
                    <div className={styles.galleryGrid}>
                        {events.map((event) => (
                            <div key={event.id} className={styles.galleryItem}>
                                <div className={styles.imagePlaceholder}>
                                    <span className={styles.placeholderIcon}>📸</span>
                                    <div className={styles.overlay}>
                                        <span className={styles.categoryBadge}>{event.category}</span>
                                    </div>
                                </div>
                                <div className={styles.eventInfo}>
                                    <h3 className={styles.eventTitle}>{event.title}</h3>
                                    <p className={styles.eventDate}>{event.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.uploadCta}>
                        <p>Have photos from our events? We'd love to feature them!</p>
                        <Link href="/contact" className="btn btn-secondary">Contact Us</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

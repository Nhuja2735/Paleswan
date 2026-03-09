import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
    title: 'Program Records | Paleswan',
    description: 'A record of programs we have supported and organized.',
};

export default function Programs() {
    // Fill in your program records here
    const programRecords = [
        {
            id: 'record-1',
            date: '',
            title: '',
            location: '',
            impact: '',
            description: ''
        },
        {
            id: 'record-2',
            date: '',
            title: '',
            location: '',
            impact: '',
            description: ''
        },
        {
            id: 'record-3',
            date: '',
            title: '',
            location: '',
            impact: '',
            description: ''
        }
    ];

    return (
        <div className={styles.programsContainer}>
            <header className={styles.pageHeader}>
                <div className="container">
                    <h1 className={styles.title}>Program Records</h1>
                    <p className={styles.subtitle}>Programs we have supported and organized</p>
                </div>
            </header>

            <section className="section">
                <div className="container">
                    <div className={styles.recordsList}>
                        {programRecords.map((record) => (
                            <div key={record.id} className={styles.recordCard}>
                                <div className={styles.recordHeader}>
                                    <span className={styles.recordDate}>{record.date}</span>
                                    <h2 className={styles.recordTitle}>{record.title}</h2>
                                </div>
                                <div className={styles.recordDetails}>
                                    <p><strong>Location:</strong> {record.location}</p>
                                    <p><strong>Impact:</strong> {record.impact}</p>
                                </div>
                                <p className={styles.recordDescription}>{record.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className={styles.ctaSection}>
                        <h2 className={styles.ctaTitle}>Want to Support Our Future Programs?</h2>
                        <Link href="/contact" className="btn btn-primary">Get Involved</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

import styles from './page.module.css';

export const metadata = {
    title: 'About Us | Paleswan',
    description: 'Our organization story, mission, and the impact we are making in Nepal.',
};

export default function About() {
    return (
        <div className={styles.aboutContainer}>
            <header className={styles.pageHeader}>
                <div className="container">
                    <h1 className={styles.title}>About Paleswan</h1>
                    <p className={styles.subtitle}>Our Story & Mission</p>
                </div>
            </header>

            <section className="section">
                <div className={`container ${styles.contentGrid}`}>
                    <div className={styles.textContent}>
                        <h2 className={styles.sectionTitle}>Our Mission</h2>
                        <p className={styles.paragraph}>
                            At Paleswan, our mission is to drive social transformation through education,
                            environmental sustainability, and cultural preservation. We believe in empowering
                            children, uplifting communities, and protecting Nepal's rich heritage.
                        </p>
                        <p className={styles.paragraph}>
                            The name "Paleswan" evokes the image of a lotus, symbolizing purity, resilience,
                            and the ability to bloom brightly even in challenging conditions. Like the lotus,
                            we strive to help every child reach their full potential.
                        </p>

                        <h2 className={`${styles.sectionTitle} ${styles.marginTop}`}>Our Vision</h2>
                        <p className={styles.paragraph}>
                            A future where every child has access to quality education, where our cultural roots
                            are celebrated and preserved, and where our environment is protected for generations to come.
                        </p>
                    </div>
                    <div className={styles.imageContent}>
                        <div className={styles.aboutImage}>
                            <div className={styles.imageOverlay}>🪷</div>
                        </div>
                        <div className={styles.statsGrid}>
                            <div className={styles.statBox}>
                                <span className={styles.statNum}>100+</span>
                                <span className={styles.statLabel}>Children Reached</span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statNum}>5+</span>
                                <span className={styles.statLabel}>Active Programs</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

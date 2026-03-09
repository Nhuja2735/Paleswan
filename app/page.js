import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <span className={styles.subtitle}>Empowering Children, Uplifting Communities</span>
            <h1 className={styles.heroTitle}>Drive Social <span className={styles.highlight}>Transformation</span></h1>
            <p className={styles.heroMission}>
              Protecting Nepal's rich heritage through education, cultural preservation, and environmental sustainability. Join us in making a difference.
            </p>
            <div className={styles.heroActions}>
              <Link href="/programs" className="btn btn-primary">Discover Our Programs</Link>
              <Link href="/about" className="btn btn-secondary">Our Story</Link>
            </div>
          </div>
          <div className={styles.heroImageContainer}>
            <div className={styles.imageOverlay}></div>
            <div className={styles.lotusDecoration}>🪷</div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.featuresSection}`}>
        <div className="container">
          <h2 className="section-title">Our Focus Areas</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>💻</div>
              <h3>Technology Literacy</h3>
              <p>Equipping children with essential digital skills to thrive in the modern world through dedicated technology classes.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🎤</div>
              <h3>Anchoring & Expression</h3>
              <p>Training children in anchoring and public speaking to help them express their ideas confidently.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🎭</div>
              <h3>Cultural Preservation</h3>
              <p>Showcasing Nepal's rich heritage through immersive cultural shows and talent platforms.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

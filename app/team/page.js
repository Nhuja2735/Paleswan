import styles from './page.module.css';

export const metadata = {
    title: 'Our Team | Paleswan',
    description: 'Meet the dedicated team behind Paleswan.',
};

export default function Team() {
    const team = [
        { id: 1, name: 'Founder / President', role: 'Leadership', bio: 'Driving the vision of Paleswan and connecting communities.' },
        { id: 2, name: 'Program Director', role: 'Operations', bio: 'Overseeing technology and cultural initiatives.' },
        { id: 3, name: 'Lead Tech Educator', role: 'Education', bio: 'Empowering children with digital literacy skills.' },
        { id: 4, name: 'Cultural Coordinator', role: 'Culture', bio: 'Preserving heritage through engaging shows and events.' },
        { id: 5, name: 'Anchoring Coach', role: 'Training', bio: 'Building confidence in the youth of Nepal.' },
        { id: 6, name: 'Community Outreach', role: 'Community', bio: 'Connecting families with our supportive programs.' },
    ];

    return (
        <div className={styles.teamContainer}>
            <header className={styles.pageHeader}>
                <div className="container">
                    <h1 className={styles.title}>Meet Our Team</h1>
                    <p className={styles.subtitle}>The heart and soul behind Paleswan</p>
                </div>
            </header>

            <section className="section">
                <div className="container">
                    <div className={styles.teamGrid}>
                        {team.map((member) => (
                            <div key={member.id} className={styles.teamCard}>
                                <div className={styles.avatarPlaceholder}>
                                    <span className={styles.avatarIcon}>👤</span>
                                </div>
                                <div className={styles.memberInfo}>
                                    <h3 className={styles.memberName}>{member.name}</h3>
                                    <p className={styles.memberRole}>{member.role}</p>
                                    <p className={styles.memberBio}>{member.bio}</p>
                                </div>
                                <div className={styles.socialLinks}>
                                    <span className={styles.socialIcon}>✉️</span>
                                    <span className={styles.socialIcon}>🔗</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.volunteerCta}>
                        <h2>Join Our Cause</h2>
                        <p>We're always looking for passionate volunteers to help us drive social transformation.</p>
                        <a href="/contact" className="btn btn-primary">Become a Volunteer</a>
                    </div>
                </div>
            </section>
        </div>
    );
}

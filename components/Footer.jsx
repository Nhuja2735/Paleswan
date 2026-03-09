import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerGrid}`}>
                <div className={styles.footerBrand}>
                    <Link href="/" className={styles.logo}>
                        <Image src="/logo.png" alt="Paleswan Logo" width={200} height={70} style={{ objectFit: "contain" }} />
                    </Link>
                    <p className={styles.mission}>
                        Driving social transformation through education, environmental sustainability, and cultural preservation.
                    </p>
                </div>

                <div className={styles.footerLinks}>
                    <h3 className={styles.heading}>Explore</h3>
                    <Link href="/about">About Us</Link>
                    <Link href="/programs">Programs</Link>
                    <Link href="/events">Gallery</Link>
                    <Link href="/team">Our Team</Link>
                </div>

                <div className={styles.footerContact}>
                    <h3 className={styles.heading}>Contact</h3>
                    <p>📧 paleswannepal@gmail.com</p>
                    <p>📞 +977 981234567</p>
                    <p>📍 Nepal</p>
                    <div className={styles.socials}>
                        <a href="https://instagram.com/paleswannepal" target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href="https://facebook.com/paleswannepal" target="_blank" rel="noopener noreferrer">Facebook</a>
                    </div>
                </div>
            </div>
            <div className={styles.footerBottom}>
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Paleswan - Social Service Organization. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

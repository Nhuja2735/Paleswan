"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    <Image src="/logo.png" alt="Paleswan Logo" width={220} height={80} style={{ objectFit: "contain" }} priority />
                </Link>

                <button
                    className={styles.hamburger}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Navigation"
                >
                    <span className={`${styles.bar} ${isOpen ? styles.barOpenTop : ""}`}></span>
                    <span className={`${styles.bar} ${isOpen ? styles.barOpenMid : ""}`}></span>
                    <span className={`${styles.bar} ${isOpen ? styles.barOpenBot : ""}`}></span>
                </button>

                <nav className={`${styles.navMenu} ${isOpen ? styles.navMenuOpen : ""}`}>
                    <Link href="/" className={styles.navLink} onClick={() => setIsOpen(false)}>Home</Link>
                    <Link href="/about" className={styles.navLink} onClick={() => setIsOpen(false)}>About</Link>
                    <Link href="/programs" className={styles.navLink} onClick={() => setIsOpen(false)}>Programs</Link>
                    <Link href="/events" className={styles.navLink} onClick={() => setIsOpen(false)}>Events</Link>
                    <Link href="/team" className={styles.navLink} onClick={() => setIsOpen(false)}>Team</Link>
                    <Link href="/contact" className={styles.navLink} onClick={() => setIsOpen(false)}>Contact</Link>
                    <Link href="/contact" className={`btn btn-primary ${styles.donateBtn}`} onClick={() => setIsOpen(false)}>
                        Support Us
                    </Link>
                </nav>
            </div>
        </header>
    );
}

"use client";
import { useState } from 'react';
import styles from './page.module.css';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                setStatus({ type: 'success', message: 'Message sent successfully! We will get back to you soon.' });
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus({ type: 'error', message: data.error || 'Failed to send message.' });
            }
        } catch (error) {
            setStatus({ type: 'error', message: 'An error occurred. Please try again later.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className={styles.contactContainer}>
            <header className={styles.pageHeader}>
                <div className="container">
                    <h1 className={styles.title}>Contact Us</h1>
                    <p className={styles.subtitle}>We'd love to hear from you</p>
                </div>
            </header>

            <section className="section">
                <div className={`container ${styles.contactGrid}`}>
                    <div className={styles.contactInfo}>
                        <h2>Get in Touch</h2>
                        <p className={styles.description}>
                            Whether you want to support our cause, volunteer, or simply learn more about Paleswan,
                            feel free to reach out to us using the form or our contact details below.
                        </p>

                        <div className={styles.infoList}>
                            <div className={styles.infoItem}>
                                <span className={styles.infoIcon}>📍</span>
                                <div>
                                    <h3>Location</h3>
                                    <p>Kathmandu, Nepal</p>
                                </div>
                            </div>
                            <div className={styles.infoItem}>
                                <span className={styles.infoIcon}>📧</span>
                                <div>
                                    <h3>Email</h3>
                                    <p>paleswannepal@gmail.com</p>
                                </div>
                            </div>
                            <div className={styles.infoItem}>
                                <span className={styles.infoIcon}>📞</span>
                                <div>
                                    <h3>Phone</h3>
                                    <p>+977 981234567</p>
                                </div>
                            </div>
                        </div>

                        <div className={styles.socialFollow}>
                            <h3>Follow Our Journey</h3>
                            <div className={styles.socialLinks}>
                                <a href="https://instagram.com/paleswannepal" target="_blank" rel="noopener noreferrer">Instagram</a>
                                <a href="https://facebook.com/paleswannepal" target="_blank" rel="noopener noreferrer">Facebook</a>
                            </div>
                        </div>
                    </div>

                    <div className={styles.contactFormContainer}>
                        <form onSubmit={handleSubmit} className={styles.contactForm}>
                            <h2>Send a Message</h2>

                            {status.message && (
                                <div className={`${styles.statusMessage} ${styles[status.type]}`}>
                                    {status.message}
                                </div>
                            )}

                            <div className={styles.formGroup}>
                                <label htmlFor="name">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="John Doe"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="message">Your Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className={`btn btn-primary ${styles.submitBtn}`}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}

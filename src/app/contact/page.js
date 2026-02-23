'use client';
import { useState } from 'react';
import { FiSend, FiMail, FiMessageCircle } from 'react-icons/fi';
import styles from './page.module.css';

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        // In a real app, this would send the form data to a backend
        setTimeout(() => setSubmitted(false), 4000);
        setForm({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <FiMessageCircle size={40} className={styles.headerIcon} />
                <h1 className={styles.title}>Get in Touch</h1>
                <p className={styles.subtitle}>
                    Have a question, suggestion, or feedback? We would love to hear from you.
                </p>
            </div>

            <div className={styles.content}>
                <div className={styles.info}>
                    <div className={styles.infoCard}>
                        <FiMail size={24} className={styles.infoIcon} />
                        <h3>Email Us</h3>
                        <p>contact@nepalimovies.matra</p>
                    </div>
                </div>

                <form className={styles.form} onSubmit={handleSubmit}>
                    {submitted && (
                        <div className={styles.success}>
                            ✅ Thank you! Your message has been sent successfully.
                        </div>
                    )}

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label className={styles.label}>Name</label>
                            <input
                                type="text"
                                className={styles.input}
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                placeholder="Your name"
                                required
                            />
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>Email</label>
                            <input
                                type="email"
                                className={styles.input}
                                value={form.email}
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                placeholder="your@email.com"
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Subject</label>
                        <input
                            type="text"
                            className={styles.input}
                            value={form.subject}
                            onChange={e => setForm({ ...form, subject: e.target.value })}
                            placeholder="What is this about?"
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Message</label>
                        <textarea
                            className={styles.textarea}
                            value={form.message}
                            onChange={e => setForm({ ...form, message: e.target.value })}
                            placeholder="Tell us more..."
                            rows={6}
                            required
                        />
                    </div>

                    <button type="submit" className={`btn btn-primary btn-lg ${styles.submitBtn}`}>
                        <FiSend size={18} />
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
}

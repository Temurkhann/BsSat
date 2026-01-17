import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with SAT Academy to learn more about our courses, ask questions, or enroll in a program. We're here to help you succeed on the SAT.",
  openGraph: {
    title: "Contact Us | SAT Academy",
    description:
      "Get in touch with SAT Academy to learn more about our courses or enroll in a program.",
    url: "/contact",
  },
  twitter: {
    title: "Contact Us | SAT Academy",
    description:
      "Get in touch with SAT Academy to learn more about our courses or enroll in a program.",
  },
};

export default function Contact() {
  return (
    <>
      <header className={styles.header}>
        <div className="container">
          <nav className={styles.nav} aria-label="Main navigation">
            <Link href="/" className={styles.logo}>
              SAT Academy
            </Link>
            <ul className={styles.navList}>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/courses">Courses</Link>
              </li>
              <li>
                <Link href="/pricing">Pricing</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.content}>
          <div className="container">
            <h1>Contact Us</h1>
            <p className={styles.intro}>
              Have questions about our courses? Want to enroll? We're here to help! Get in touch
              with us using the information below.
            </p>
            <div className={styles.contactGrid}>
              <div className={styles.contactInfo}>
                <h2>Get in Touch</h2>
                <div className={styles.infoItem}>
                  <h3>Email</h3>
                  <p>
                    <a href="mailto:info@satacademy.com">info@satacademy.com</a>
                  </p>
                </div>
                <div className={styles.infoItem}>
                  <h3>Phone</h3>
                  <p>
                    <a href="tel:+1234567890">(123) 456-7890</a>
                  </p>
                </div>
                <div className={styles.infoItem}>
                  <h3>Office Hours</h3>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
              <div className={styles.contactForm}>
                <h2>Send us a Message</h2>
                <form className={styles.form}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" required />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" required />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="subject">Subject</label>
                    <input type="text" id="subject" name="subject" required />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" rows={5} required></textarea>
                  </div>
                  <button type="submit" className={styles.submitButton}>
                    Send Message
                  </button>
                </form>
                <p className={styles.formNote}>
                  Note: This is a placeholder form. Form functionality will be implemented with your
                  preferred backend service or CMS integration.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} SAT Academy. All rights reserved.</p>
          <nav aria-label="Footer navigation">
            <ul className={styles.footerNav}>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/courses">Courses</Link>
              </li>
              <li>
                <Link href="/pricing">Pricing</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </>
  );
}

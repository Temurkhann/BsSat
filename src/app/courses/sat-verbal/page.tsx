import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "SAT Verbal Preparation Course",
  description:
    "Excel in SAT Verbal with our comprehensive preparation course. Master reading comprehension, writing, and language skills with expert instruction and practice materials.",
  openGraph: {
    title: "SAT Verbal Preparation Course | SAT Academy",
    description:
      "Excel in SAT Verbal with our comprehensive preparation course. Master reading comprehension, writing, and language skills.",
    url: "/courses/sat-verbal",
  },
  twitter: {
    title: "SAT Verbal Preparation Course | SAT Academy",
    description:
      "Excel in SAT Verbal with our comprehensive preparation course. Master reading comprehension, writing, and language skills.",
  },
};

export default function SATVerbal() {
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
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
              <Link href="/">Home</Link> / <Link href="/courses">Courses</Link> / SAT Verbal
            </nav>
            <h1>SAT Verbal Preparation Course</h1>
            <div className={styles.textContent}>
              <p className={styles.lead}>
                Master the SAT Verbal section with our comprehensive course covering reading
                comprehension, writing, and language skills essential for test success.
              </p>
              <h2>Course Overview</h2>
              <p>
                Our SAT Verbal course provides in-depth instruction on reading comprehension,
                writing, and language skills. You'll learn effective strategies for analyzing
                passages, understanding context, and improving your grammar and usage skills.
              </p>
              <h2>What You'll Learn</h2>
              <ul className={styles.learningList}>
                <li>Critical reading strategies and techniques</li>
                <li>Analysis of literary and informational texts</li>
                <li>Grammar and usage rules</li>
                <li>Effective writing and language skills</li>
                <li>Vocabulary building and context clues</li>
                <li>Time management for reading passages</li>
              </ul>
              <h2>Course Features</h2>
              <ul className={styles.featureList}>
                <li>Comprehensive reading comprehension training</li>
                <li>Grammar and writing skills review</li>
                <li>Practice passages with detailed explanations</li>
                <li>Vocabulary exercises and word lists</li>
                <li>Expert instructor feedback and support</li>
                <li>Full-length practice tests</li>
              </ul>
              <div className={styles.cta}>
                <Link href="/pricing" className={styles.primaryButton}>
                  View Pricing
                </Link>
                <Link href="/contact" className={styles.secondaryButton}>
                  Contact Us
                </Link>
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

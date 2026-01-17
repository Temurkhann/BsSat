import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Master the SAT with our comprehensive test preparation courses. Expert tutoring for SAT Math and Verbal sections with proven study methods and practice tests.",
  openGraph: {
    title: "SAT Academy - Expert Test Preparation & Tutoring",
    description:
      "Master the SAT with our comprehensive test preparation courses. Expert tutoring for SAT Math and Verbal sections.",
    url: "/",
  },
  twitter: {
    title: "SAT Academy - Expert Test Preparation & Tutoring",
    description:
      "Master the SAT with our comprehensive test preparation courses. Expert tutoring for SAT Math and Verbal sections.",
  },
};

export default function Home() {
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
        <section className={styles.hero}>
          <div className="container">
            <h1>Excel in Your SAT with Expert Preparation</h1>
            <p className={styles.heroSubtitle}>
              Comprehensive SAT preparation courses designed to help you achieve your target score.
              Master both Math and Verbal sections with our proven teaching methods.
            </p>
            <div className={styles.ctas}>
              <Link href="/courses" className={styles.primaryButton}>
                Explore Courses
              </Link>
              <Link href="/contact" className={styles.secondaryButton}>
                Get Started
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.features}>
          <div className="container">
            <h2>Why Choose SAT Academy?</h2>
            <div className={styles.featureGrid}>
              <article className={styles.featureCard}>
                <h3>Expert Instructors</h3>
                <p>
                  Learn from experienced tutors who specialize in SAT preparation and understand the
                  test format inside and out.
                </p>
              </article>
              <article className={styles.featureCard}>
                <h3>Comprehensive Curriculum</h3>
                <p>
                  Our courses cover all sections of the SAT, including detailed instruction for Math
                  and Verbal components.
                </p>
              </article>
              <article className={styles.featureCard}>
                <h3>Practice Tests & Materials</h3>
                <p>
                  Access extensive practice materials and simulated tests to build confidence and
                  improve your performance.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.courseLinks}>
          <div className="container">
            <h2>Our Courses</h2>
            <div className={styles.courseGrid}>
              <article className={styles.courseCard}>
                <h3>
                  <Link href="/courses/sat-math">SAT Math Preparation</Link>
                </h3>
                <p>
                  Master algebra, geometry, and data analysis with our comprehensive SAT Math course.
                </p>
                <Link href="/courses/sat-math" className={styles.linkButton}>
                  Learn More →
                </Link>
              </article>
              <article className={styles.courseCard}>
                <h3>
                  <Link href="/courses/sat-verbal">SAT Verbal Preparation</Link>
                </h3>
                <p>
                  Improve reading comprehension, writing, and language skills for the SAT Verbal
                  section.
                </p>
                <Link href="/courses/sat-verbal" className={styles.linkButton}>
                  Learn More →
                </Link>
              </article>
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

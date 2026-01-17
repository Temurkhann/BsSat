import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "View our competitive pricing for SAT preparation courses. Choose from individual courses or comprehensive packages designed to fit your budget and schedule.",
  openGraph: {
    title: "Pricing | SAT Academy",
    description:
      "View our competitive pricing for SAT preparation courses. Choose from individual courses or comprehensive packages.",
    url: "/pricing",
  },
  twitter: {
    title: "Pricing | SAT Academy",
    description:
      "View our competitive pricing for SAT preparation courses. Choose from individual courses or comprehensive packages.",
  },
};

export default function Pricing() {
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
            <h1>Pricing Plans</h1>
            <p className={styles.intro}>
              Choose the plan that best fits your needs and budget. All plans include expert
              instruction and comprehensive study materials.
            </p>
            <div className={styles.pricingGrid}>
              <article className={styles.pricingCard}>
                <h2>SAT Math Course</h2>
                <div className={styles.price}>
                  <span className={styles.amount}>$299</span>
                  <span className={styles.period}>per course</span>
                </div>
                <ul className={styles.featureList}>
                  <li>Complete math curriculum</li>
                  <li>Practice tests and materials</li>
                  <li>Expert instructor support</li>
                  <li>6-week course duration</li>
                </ul>
                <Link href="/contact" className={styles.primaryButton}>
                  Enroll Now
                </Link>
              </article>
              <article className={styles.pricingCard}>
                <h2>SAT Verbal Course</h2>
                <div className={styles.price}>
                  <span className={styles.amount}>$299</span>
                  <span className={styles.period}>per course</span>
                </div>
                <ul className={styles.featureList}>
                  <li>Reading comprehension training</li>
                  <li>Writing and language review</li>
                  <li>Vocabulary building exercises</li>
                  <li>6-week course duration</li>
                </ul>
                <Link href="/contact" className={styles.primaryButton}>
                  Enroll Now
                </Link>
              </article>
              <article className={styles.pricingCard}>
                <h2>Complete SAT Prep</h2>
                <div className={styles.price}>
                  <span className={styles.amount}>$499</span>
                  <span className={styles.period}>package</span>
                </div>
                <ul className={styles.featureList}>
                  <li>Both Math and Verbal courses</li>
                  <li>Full-length practice tests</li>
                  <li>Comprehensive study materials</li>
                  <li>12-week comprehensive program</li>
                  <li>Priority instructor support</li>
                </ul>
                <Link href="/contact" className={styles.primaryButton}>
                  Enroll Now
                </Link>
              </article>
            </div>
            <div className={styles.additionalInfo}>
              <h2>Additional Information</h2>
              <p>
                All courses include access to our online learning platform, downloadable materials,
                and email support. Group discounts are available for multiple students. Contact us
                for more information about payment plans and financial assistance options.
              </p>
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

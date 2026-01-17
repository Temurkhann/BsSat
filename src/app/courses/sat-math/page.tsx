import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "SAT Math Preparation Course",
  description:
    "Master SAT Math with our comprehensive preparation course. Learn algebra, geometry, trigonometry, and data analysis with expert instruction and practice tests.",
  openGraph: {
    title: "SAT Math Preparation Course | SAT Academy",
    description:
      "Master SAT Math with our comprehensive preparation course. Learn algebra, geometry, trigonometry, and data analysis.",
    url: "/courses/sat-math",
  },
  twitter: {
    title: "SAT Math Preparation Course | SAT Academy",
    description:
      "Master SAT Math with our comprehensive preparation course. Learn algebra, geometry, trigonometry, and data analysis.",
  },
};

export default function SATMath() {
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
              <Link href="/">Home</Link> / <Link href="/courses">Courses</Link> / SAT Math
            </nav>
            <h1>SAT Math Preparation Course</h1>
            <div className={styles.textContent}>
              <p className={styles.lead}>
                Master all aspects of the SAT Math section with our comprehensive preparation course
                designed to boost your confidence and improve your score.
              </p>
              <h2>Course Overview</h2>
              <p>
                Our SAT Math course covers all topics tested on the exam, including algebra, advanced
                math, problem-solving and data analysis, and geometry and trigonometry. You'll learn
                not just what to study, but how to approach each type of question strategically.
              </p>
              <h2>What You'll Learn</h2>
              <ul className={styles.learningList}>
                <li>Core algebraic concepts and operations</li>
                <li>Geometry and trigonometry fundamentals</li>
                <li>Data analysis and statistics</li>
                <li>Problem-solving strategies and techniques</li>
                <li>Time management skills for the exam</li>
                <li>How to avoid common mistakes</li>
              </ul>
              <h2>Course Features</h2>
              <ul className={styles.featureList}>
                <li>Comprehensive curriculum covering all math topics</li>
                <li>Multiple full-length practice tests</li>
                <li>Detailed answer explanations and review</li>
                <li>Expert instructor support and guidance</li>
                <li>Flexible learning schedule</li>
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

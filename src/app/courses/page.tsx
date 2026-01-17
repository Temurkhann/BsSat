import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Our Courses",
  description:
    "Explore our comprehensive SAT preparation courses. Choose from SAT Math, SAT Verbal, or full test preparation packages designed to boost your score.",
  openGraph: {
    title: "Our Courses | SAT Academy",
    description:
      "Explore our comprehensive SAT preparation courses. Choose from SAT Math, SAT Verbal, or full test preparation packages.",
    url: "/courses",
  },
  twitter: {
    title: "Our Courses | SAT Academy",
    description:
      "Explore our comprehensive SAT preparation courses. Choose from SAT Math, SAT Verbal, or full test preparation packages.",
  },
};

export default function Courses() {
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
            <h1>Our Courses</h1>
            <p className={styles.intro}>
              Choose from our comprehensive SAT preparation courses designed to help you master
              every section of the exam.
            </p>
            <div className={styles.courseGrid}>
              <article className={styles.courseCard}>
                <h2>
                  <Link href="/courses/sat-math">SAT Math Preparation</Link>
                </h2>
                <p>
                  Master algebra, geometry, trigonometry, and data analysis with our comprehensive
                  SAT Math course. Learn problem-solving strategies and practice with real test
                  questions.
                </p>
                <ul className={styles.featureList}>
                  <li>Complete coverage of all math topics</li>
                  <li>Strategic problem-solving techniques</li>
                  <li>Practice tests and review sessions</li>
                  <li>Expert instructor support</li>
                </ul>
                <Link href="/courses/sat-math" className={styles.learnMore}>
                  Learn More →
                </Link>
              </article>
              <article className={styles.courseCard}>
                <h2>
                  <Link href="/courses/sat-verbal">SAT Verbal Preparation</Link>
                </h2>
                <p>
                  Improve your reading comprehension, writing, and language skills for the SAT
                  Verbal section. Develop critical reading strategies and master grammar rules.
                </p>
                <ul className={styles.featureList}>
                  <li>Reading comprehension strategies</li>
                  <li>Writing and language review</li>
                  <li>Vocabulary building exercises</li>
                  <li>Practice passages and questions</li>
                </ul>
                <Link href="/courses/sat-verbal" className={styles.learnMore}>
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

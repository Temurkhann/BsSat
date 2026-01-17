import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read our latest articles on SAT preparation tips, study strategies, test-taking techniques, and educational insights to help you succeed on the SAT.",
  openGraph: {
    title: "Blog | SAT Academy",
    description:
      "Read our latest articles on SAT preparation tips, study strategies, and test-taking techniques.",
    url: "/blog",
  },
  twitter: {
    title: "Blog | SAT Academy",
    description:
      "Read our latest articles on SAT preparation tips, study strategies, and test-taking techniques.",
  },
};

export default function Blog() {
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
            <h1>SAT Preparation Blog</h1>
            <p className={styles.intro}>
              Discover expert tips, study strategies, and insights to help you excel on the SAT.
            </p>
            <div className={styles.blogGrid}>
              <article className={styles.blogCard}>
                <h2>
                  <Link href="/blog/10-essential-sat-math-strategies">
                    10 Essential SAT Math Strategies
                  </Link>
                </h2>
                <p className={styles.meta}>Posted on January 15, 2024</p>
                <p>
                  Learn the most effective strategies for tackling the SAT Math section and
                  improving your score.
                </p>
                <Link href="/blog/10-essential-sat-math-strategies" className={styles.readMore}>
                  Read More →
                </Link>
              </article>
              <article className={styles.blogCard}>
                <h2>
                  <Link href="/blog/improving-sat-reading-comprehension">
                    Improving SAT Reading Comprehension
                  </Link>
                </h2>
                <p className={styles.meta}>Posted on January 10, 2024</p>
                <p>
                  Discover techniques to enhance your reading comprehension skills and excel on the
                  SAT Verbal section.
                </p>
                <Link
                  href="/blog/improving-sat-reading-comprehension"
                  className={styles.readMore}
                >
                  Read More →
                </Link>
              </article>
              <article className={styles.blogCard}>
                <h2>
                  <Link href="/blog/sat-test-day-tips">SAT Test Day Tips and Checklist</Link>
                </h2>
                <p className={styles.meta}>Posted on January 5, 2024</p>
                <p>
                  Prepare for test day with our comprehensive checklist and tips for success on the
                  SAT.
                </p>
                <Link href="/blog/sat-test-day-tips" className={styles.readMore}>
                  Read More →
                </Link>
              </article>
            </div>
            <p className={styles.note}>
              More articles coming soon! Check back regularly for new SAT preparation tips and
              insights.
            </p>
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

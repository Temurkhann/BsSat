import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SAT Academy's mission to help students excel on the SAT. Meet our expert team of instructors and discover our proven teaching methods.",
  openGraph: {
    title: "About Us | SAT Academy",
    description:
      "Learn about SAT Academy's mission to help students excel on the SAT. Meet our expert team of instructors.",
    url: "/about",
  },
  twitter: {
    title: "About Us | SAT Academy",
    description:
      "Learn about SAT Academy's mission to help students excel on the SAT. Meet our expert team of instructors.",
  },
};

export default function About() {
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
            <h1>About SAT Academy</h1>
            <div className={styles.textContent}>
              <p>
                SAT Academy is dedicated to helping students achieve their target scores on the SAT
                through comprehensive preparation courses, expert instruction, and proven study
                methods.
              </p>
              <h2>Our Mission</h2>
              <p>
                We believe that every student has the potential to excel on the SAT with the right
                guidance and resources. Our mission is to provide high-quality test preparation that
                empowers students to reach their academic goals.
              </p>
              <h2>Our Approach</h2>
              <p>
                Our courses combine in-depth content review, strategic test-taking techniques, and
                extensive practice opportunities. We focus on both the Math and Verbal sections,
                ensuring students are fully prepared for all aspects of the exam.
              </p>
              <h2>Expert Instructors</h2>
              <p>
                Our team consists of experienced educators who specialize in SAT preparation. They
                understand the nuances of the test and are committed to helping each student
                succeed.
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

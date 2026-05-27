import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>Believe Conference</span>
          <p className={styles.verse}>
            &ldquo;that they may all be one&hellip; so that the world may
            believe that You sent Me.&rdquo;
            <br />
            <span className={styles.ref}>John 17:21 · NASB</span>
          </p>
        </div>
        <nav className={styles.links}>
          <a href="#mission">Mission</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#values">Values</a>
          <a href="#creed">Creed</a>
          <a href="#speakers">Speakers</a>
          <a href="#faq">FAQ</a>
          <a href="#register">Register</a>
          <a href="#contact">Contact</a>
        </nav>
        <p className={styles.copy}>
          © 2027 Believe Conference · Dallas, Texas. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

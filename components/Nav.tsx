"use client";

import { useEffect, useState } from "react";
import styles from "./Nav.module.css";

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <div className={styles.bar}>
        <span className={styles.pill}>August 2027</span>
        <span className={styles.barText}>
          Believe Conference at AT&amp;T Stadium, Dallas —
        </span>
        <a href="#register" className={styles.barLink}>
          Reserve your place
        </a>
      </div>
      <nav className={styles.nav}>
        <a href="#" className={styles.logo}>
          Believe Conference
        </a>
        <ul className={styles.links}>
          <li><a href="#mission">Mission</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#speakers">Speakers</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
        <div className={styles.right}>
          <a href="#contact" className={styles.ghost}>
            Contact
          </a>
          <a href="#register" className={styles.cta}>
            Register
          </a>
          <button
            className={styles.burger}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
      {open && (
        <div className={styles.mobile}>
          <a href="#mission" onClick={() => setOpen(false)}>Mission</a>
          <a href="#experience" onClick={() => setOpen(false)}>Experience</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#speakers" onClick={() => setOpen(false)}>Speakers</a>
          <a href="#faq" onClick={() => setOpen(false)}>FAQ</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          <a href="#register" className={styles.mobileCta} onClick={() => setOpen(false)}>
            Register
          </a>
        </div>
      )}
    </>
  );
}

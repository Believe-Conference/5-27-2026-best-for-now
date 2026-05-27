"use client";

import styles from "./Hero.module.css";

export default function Hero() {
  // Subtle Ken Burns breathing is handled via CSS animation in the module.
  return (
    <section className={styles.hero} id="home">
      <div className={styles.bg} />
      <div className={styles.gradient} aria-hidden="true" />
    </section>
  );
}

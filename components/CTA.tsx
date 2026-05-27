"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./CTA.module.css";

export default function CTA() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.fade}`, {
        opacity: 0,
        y: 32,
        stagger: 0.12,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className={styles.section} id="register">
      <div className={styles.aurora} aria-hidden="true" />
      <div className={styles.inner}>
        <span className={`${styles.eyebrow} ${styles.fade}`}>Partner with us</span>
        <h2 className={`${styles.title} ${styles.fade}`}>
          Help us make God&rsquo;s prayer
          <br />
          <em>our reality.</em>
        </h2>
        <p className={`${styles.copy} ${styles.fade}`}>
          Believe Conference is a faith-funded movement. Your partnership makes
          it possible to bring thousands of believers together and launch a
          year-long discipleship movement across Dallas.
        </p>
        <div className={`${styles.actions} ${styles.fade}`}>
          <a href="#contact" className={styles.primary}>Register your interest</a>
          <a href="#contact" className={styles.secondary}>Partner &amp; donate</a>
        </div>
        <p className={`${styles.venue} ${styles.fade}`}>
          AT&amp;T Stadium · Arlington, TX · August 2027
        </p>
      </div>
    </section>
  );
}

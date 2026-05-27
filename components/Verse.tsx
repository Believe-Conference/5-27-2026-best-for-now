"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Verse.module.css";

export default function Verse() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.line}`, {
        opacity: 0,
        y: 24,
        stagger: 0.12,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className={styles.section}>
      <div className={styles.inner}>
        <span className={`${styles.label} ${styles.line}`}>Founding Scripture</span>
        <blockquote className={styles.quote}>
          <span className={styles.line}>
            &ldquo;that they may all be one; even as You, Father, are in Me
          </span>
          <span className={styles.line}>
            and I in You, that they also may be in Us,
          </span>
          <span className={styles.line}>
            so that the world may believe that You sent Me.&rdquo;
          </span>
        </blockquote>
        <p className={`${styles.ref} ${styles.line}`}>John 17:21 · NASB</p>
      </div>
    </section>
  );
}

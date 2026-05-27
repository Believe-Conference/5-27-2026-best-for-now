"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Speakers.module.css";

const SPEAKERS = [
  { initial: "?", name: "To be announced", role: "Keynote Speaker" },
  { initial: "?", name: "To be announced", role: "Guest Speaker" },
  { initial: "?", name: "To be announced", role: "Worship Leader" },
  { initial: "?", name: "To be announced", role: "Guest Speaker" },
];

export default function Speakers() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.card}`, {
        opacity: 0,
        y: 32,
        stagger: 0.1,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: `.${styles.grid}`, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className={styles.section} id="speakers">
      <div className={styles.inner}>
        <div className={styles.head}>
          <span className={styles.eyebrow}>Who&rsquo;s speaking</span>
          <h2 className={styles.title}>
            The voices that will <em>carry the Word</em>
          </h2>
          <p className={styles.sub}>
            Renowned faithful leaders who equip believers to build on the
            unshakable foundation of God&rsquo;s Word. Announcements coming in 2026.
          </p>
        </div>
        <div className={styles.grid}>
          {SPEAKERS.map((s, i) => (
            <article key={i} className={styles.card}>
              <div className={styles.avatar}>
                <span>{s.initial}</span>
              </div>
              <div className={styles.info}>
                <h3>{s.name}</h3>
                <p>{s.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./About.module.css";

const NOTS = [
  "a concert, a brand, or a show.",
  "building a name for ourselves.",
  "a denomination, nor a substitute for the local church.",
  "seeking to entertain, impress, or compete.",
];

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.notLine}`, {
        opacity: 0,
        x: -16,
        stagger: 0.08,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: { trigger: `.${styles.notList}`, start: "top 75%" },
      });
      gsap.from(`.${styles.exist}`, {
        opacity: 0,
        y: 32,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: `.${styles.exist}`, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className={styles.section} id="about">
      <div className={styles.inner}>
        <span className={styles.eyebrow}>About</span>
        <h2 className={styles.title}>We are <em>not</em></h2>
        <ul className={styles.notList}>
          {NOTS.map((n) => (
            <li key={n} className={styles.notLine}>
              <span className={styles.notMarker} />
              {n}
            </li>
          ))}
        </ul>

        <div className={styles.exist}>
          <span className={styles.eyebrow}>Why we exist</span>
          <p className={styles.existText}>
            To exalt <em>Jesus Christ</em> — to call His church back to the
            Word, to holiness, and to one another in love.
          </p>
          <p className={styles.existKicker}>
            This is not our idea. This is God&rsquo;s prayer.
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Values.module.css";

const VALUES = [
  {
    n: "01",
    title: "Jesus Christ",
    body:
      "Everything begins and ends with Jesus. He is not part of our message — He is the message. We gather to lift high His name, trust His Word, and honor His cross.",
    ref: "Romans 11:36",
  },
  {
    n: "02",
    title: "Loyalty to Jesus Christ",
    body:
      "Holy fidelity — grace-fueled faithfulness that clings to Christ when truth is costly and holiness is rare.",
    ref: "Deuteronomy 6:5 · Revelation 2:10",
  },
  {
    n: "03",
    title: "Unity in Jesus Christ",
    body:
      "Unity grounded in truth and expressed through love. When believers walk together in holiness, the world sees that the Father sent the Son.",
    ref: "John 17:21 · Ephesians 4:1–3",
  },
];

export default function Values() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.card}`, {
        opacity: 0,
        y: 32,
        stagger: 0.12,
        duration: 1.0,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className={styles.section} id="values">
      <div className={styles.inner}>
        <span className={styles.eyebrow}>What we believe</span>
        <h2 className={styles.title}>Core values</h2>
        <div className={styles.grid}>
          {VALUES.map((v) => (
            <article key={v.n} className={styles.card}>
              <span className={styles.n}>{v.n}</span>
              <h3 className={styles.cardTitle}>{v.title}</h3>
              <p className={styles.cardBody}>{v.body}</p>
              <p className={styles.cardRef}>{v.ref}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

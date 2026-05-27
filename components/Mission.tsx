"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Mission.module.css";

export default function Mission() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.fade}`, {
        opacity: 0,
        y: 28,
        stagger: 0.12,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className={styles.section} id="mission">
      <div className={styles.inner}>
        <div className={styles.lockup}>
          <span className={`${styles.label} ${styles.fade}`}>Our Mission</span>
          <p className={`${styles.statement} ${styles.fade}`}>
            To unite this generation of young adults into an
            {" "}<em>abiding relationship</em> with Jesus Christ.
          </p>
        </div>

        <div className={styles.divider} />

        <div className={styles.lockup}>
          <span className={`${styles.label} ${styles.fade}`}>Our Vision</span>
          <p className={`${styles.statement} ${styles.fade}`}>
            To see the world <em>transformed by Jesus Christ</em> through the
            faithful example of the Church in Dallas, Texas.
          </p>
        </div>
      </div>
    </section>
  );
}

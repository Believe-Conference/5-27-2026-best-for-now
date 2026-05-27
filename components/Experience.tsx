"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Experience.module.css";

/**
 * The Believe Conference Experience
 *
 * Layout:
 *  - Left column is STICKY (CSS position: sticky). It contains the giant
 *    active-pillar index, title, and progress bar. It stays pinned in
 *    the viewport while the user scrolls past the five pillar cards on
 *    the right.
 *  - Right column is a normal vertical stack of five pillar cards.
 *
 * Behavior:
 *  - As each pillar reaches the activation line in the viewport, it
 *    becomes "lit" — opacity raises to 100%, rule extends, and the
 *    sticky index updates to point to it.
 *  - Once a pillar is lit, it STAYS lit forever — scrolling back up does
 *    NOT darken it again. We track "highestReached" rather than
 *    "currentlyActive".
 */

const PILLARS = [
  {
    id: "praise",
    n: "01",
    title: "Dynamic Praise",
    body:
      "Spirit-filled and Christ-centered worship, led by trusted artists, that unites cultures and invites believers to encounter God’s presence, exalt His name, and respond with lives fully surrendered to Him.",
  },
  {
    id: "teaching",
    n: "02",
    title: "Compelling Teaching",
    body:
      "Relevant and transformative teaching from the Bible by renowned faithful leaders that equips believers to build their lives on the unshakable foundation of God’s Word.",
  },
  {
    id: "community",
    n: "03",
    title: "Intentional Community",
    body:
      "Opportunities for meaningful connection, encouragement, and mutual accountability within the body of Christ.",
  },
  {
    id: "focus",
    n: "04",
    title: "Christ-Centered Focus",
    body:
      "Every element of the conference will be centered on the person and work of Jesus Christ, the true foundation of our faith.",
  },
  {
    id: "truth",
    n: "05",
    title: "Anchored in Truth",
    body:
      "The Word of God will be declared. The whole conference is grounded in the infallible and decisive truth of the Bible, without any wavering.",
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const pillarRefs = useRef<(HTMLElement | null)[]>([]);

  // We only track the highest pillar reached. Once lit, never un-lit.
  const [reached, setReached] = useState(0);
  const reachedRef = useRef(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const pillars = pillarRefs.current.filter(Boolean) as HTMLElement[];

      // For each pillar, set up a one-way trigger that lights it permanently.
      pillars.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 70%", // when this pillar's top crosses 70% of viewport
          onEnter: () => {
            // Only advance forward — never go back
            if (i > reachedRef.current) {
              reachedRef.current = i;
              setReached(i);
            }
          },
        });
      });

      // Header text reveal (one-shot, no reversal)
      gsap.from(`.${styles.title} .${styles.titleLine}`, {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: `.${styles.header}`,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activePillar = PILLARS[reached];

  return (
    <section ref={sectionRef} className={styles.section} id="experience">
      <div className={styles.aurora} aria-hidden="true" />
      <div className={styles.inner}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.eyebrow}>The Experience</span>
          <h2 className={styles.title}>
            <span className={styles.titleLine}>The Believe</span>
            <span className={styles.titleLine}>
              <em>Conference</em> Experience
            </span>
          </h2>
          <p className={styles.intro}>
            Three days at AT&amp;T Stadium devoted to a single generation —
            young adults longing to know and be known by Jesus Christ.
            Five pillars shape every moment.
          </p>
        </div>

        {/* Split: sticky index on left, pillar cards on right */}
        <div className={styles.split}>
          <aside className={styles.sticky}>
            <div className={styles.indexWrap}>
              <span className={styles.indexLabel}>The Five Pillars</span>
              <div className={styles.indexCounter}>
                <span className={styles.indexCurrent} key={reached}>
                  {activePillar.n}
                </span>
                <span className={styles.indexSep}>/</span>
                <span className={styles.indexTotal}>05</span>
              </div>
              <div className={styles.activeTitle} key={`t-${reached}`}>
                {activePillar.title}
              </div>
              <div className={styles.progress}>
                {PILLARS.map((_, i) => (
                  <span
                    key={i}
                    className={[
                      styles.tick,
                      i < reached ? styles.tickPast : "",
                      i === reached ? styles.tickActive : "",
                    ].join(" ")}
                  />
                ))}
              </div>
            </div>
          </aside>

          <div className={styles.pillars}>
            {PILLARS.map((p, i) => (
              <article
                key={p.id}
                ref={(el) => { pillarRefs.current[i] = el; }}
                className={[
                  styles.pillar,
                  i <= reached ? styles.pillarLit : "",
                ].join(" ")}
              >
                <div className={styles.pillarMeta}>
                  <span className={styles.pillarN}>{p.n}</span>
                  <span className={styles.pillarRule} />
                </div>
                <h3 className={styles.pillarTitle}>{p.title}</h3>
                <p className={styles.pillarBody}>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

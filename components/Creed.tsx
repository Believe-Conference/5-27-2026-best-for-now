"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Creed.module.css";

export default function Creed() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.fade}`, {
        opacity: 0,
        y: 24,
        stagger: 0.08,
        duration: 1.0,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className={styles.section} id="creed">
      <div className={styles.inner}>
        <div className={styles.head}>
          <span className={`${styles.eyebrow} ${styles.fade}`}>
            Statement of Faith
          </span>
          <h2 className={`${styles.title} ${styles.fade}`}>The Nicene Creed</h2>
          <p className={`${styles.note} ${styles.fade}`}>
            The historic confession of the universal Christian Church (AD 325 / 381),
            affirmed by believers across centuries and continents.
          </p>
        </div>

        <div className={styles.creedBlock}>
          <p className={`${styles.stanza} ${styles.fade}`}>
            We believe in one God, the Father Almighty,
            <br />
            Maker of heaven and earth, and of all things visible and invisible.
          </p>

          <p className={`${styles.stanza} ${styles.fade}`}>
            And in one Lord Jesus Christ, the only-begotten Son of God,
            <br />
            begotten of the Father before all worlds,
            <br />
            God of God, Light of Light, very God of very God,
            <br />
            begotten, not made, being of one substance with the Father,
            <br />
            by whom all things were made;
          </p>

          <p className={`${styles.stanza} ${styles.fade}`}>
            Who for us men and for our salvation came down from heaven,
            <br />
            and was incarnate by the Holy Spirit of the Virgin Mary,
            <br />
            and was made man;
          </p>

          <p className={`${styles.stanza} ${styles.fade}`}>
            And was crucified also for us under Pontius Pilate.
            <br />
            He suffered and was buried;
            <br />
            And the third day He rose again, according to the Scriptures;
            <br />
            And ascended into heaven, and sits at the right hand of the Father;
            <br />
            And He shall come again, with glory, to judge both the living and the dead;
            <br />
            Whose kingdom shall have no end.
          </p>

          <p className={`${styles.stanza} ${styles.fade}`}>
            And we believe in the Holy Spirit, the Lord and Giver of Life;
            <br />
            Who proceeds from the Father and the Son;
            <br />
            Who with the Father and the Son together is worshipped and glorified;
            <br />
            Who spoke by the prophets.
          </p>

          <p className={`${styles.stanza} ${styles.fade}`}>
            And we believe in one holy <em>universal</em> and apostolic Church.
            <br />
            We acknowledge one baptism for the remission of sins;
            <br />
            And we look for the resurrection of the dead,
            <br />
            And the life of the world to come.
          </p>

          <p className={`${styles.amen} ${styles.fade}`}>Amen.</p>
        </div>
      </div>
    </section>
  );
}

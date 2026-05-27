"use client";

import { useState } from "react";
import styles from "./FAQ.module.css";

const FAQS = [
  {
    q: "What is Believe Conference?",
    a: "Believe Conference is a citywide three-day gathering in Dallas devoted to uniting the body of Christ and awakening a generation of disciples to abide in the transforming truth of God's Word. It is anchored in the prayer of Jesus in John 17:21.",
  },
  {
    q: "When is it?",
    a: "August 2027. The specific dates will be announced in advance of registration opening.",
  },
  {
    q: "Who is this for?",
    a: "Young adults across the Dallas–Fort Worth area, along with the pastors and leaders who shepherd them. Every faithful church and denomination is welcome.",
  },
  {
    q: "Where is it held?",
    a: "AT&T Stadium in Arlington, Texas — one of the most iconic venues in America, seating over 80,000. A fitting place to host a citywide gathering of the Church in Dallas.",
  },
  {
    q: "Is this just another Christian conference?",
    a: "No. We are not a concert, a brand, or a show. We are not building a name for ourselves. We exist for one reason: to exalt Jesus Christ — to call His church back to the Word, to holiness, and to one another in love. The conference launches a year-long discipleship movement.",
  },
  {
    q: "How can my church get involved?",
    a: "Reach out to us at dean@believeconferences.com to discuss group registration, partnership opportunities, volunteer teams, and how your church can be part of the year-long discipleship movement.",
  },
  {
    q: "When will tickets be available?",
    a: "Ticketing details and pricing will be announced in 2026. Register your interest now and you will be among the first to know. Group pricing will be available for churches.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className={styles.section} id="faq">
      <div className={styles.inner}>
        <span className={styles.eyebrow}>Common questions</span>
        <h2 className={styles.title}>You ask. We answer.</h2>
        <div className={styles.list}>
          {FAQS.map((f, i) => (
            <div key={i} className={styles.item} data-open={open === i}>
              <button
                className={styles.btn}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className={styles.q}>{f.q}</span>
                <span className={styles.icon} aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="14" height="14">
                    <line x1="3" y1="8" x2="13" y2="8" stroke="currentColor" strokeWidth="1.5" />
                    <line
                      x1="8" y1="3" x2="8" y2="13"
                      stroke="currentColor" strokeWidth="1.5"
                      className={styles.vline}
                    />
                  </svg>
                </span>
              </button>
              <div className={styles.bodyWrap}>
                <p className={styles.body}>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

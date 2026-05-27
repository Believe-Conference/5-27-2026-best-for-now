"use client";

import { useState } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    const form = e.currentTarget;
    setTimeout(() => {
      setSent(false);
      form.reset();
    }, 3000);
  }

  return (
    <section className={styles.section} id="contact">
      <div className={styles.inner}>
        <div className={styles.info}>
          <span className={styles.eyebrow}>Get in touch</span>
          <h2 className={styles.title}>
            Let&rsquo;s talk about <em>Dallas</em>.
          </h2>
          <p className={styles.sub}>
            Whether you&rsquo;re a pastor, church leader, sponsor, or simply
            want to know more — we&rsquo;d love to hear from you.
          </p>
          <dl className={styles.details}>
            <div className={styles.row}>
              <dt>Email</dt><dd>dean@believeconferences.com</dd>
            </div>
            <div className={styles.row}>
              <dt>Lead</dt><dd>Dean Travis Ferguson, CEO</dd>
            </div>
            <div className={styles.row}>
              <dt>Venue</dt><dd>AT&amp;T Stadium, Arlington TX</dd>
            </div>
            <div className={styles.row}>
              <dt>Date</dt><dd>August 2027</dd>
            </div>
          </dl>
        </div>

        <form className={styles.form} onSubmit={onSubmit}>
          <Field label="Name" type="text" required />
          <Field label="Email" type="email" required />
          <Field label="Church or organization" type="text" />
          <SelectField
            label="I am a..."
            options={[
              "Pastor / Church Leader",
              "Church Member",
              "Potential Sponsor",
              "Volunteer",
              "Media / Press",
              "Other",
            ]}
          />
          <TextField label="Message" />
          <button type="submit" className={styles.submit} disabled={sent}>
            {sent ? "Message sent ✓" : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, type, required }: { label: string; type: string; required?: boolean }) {
  return (
    <label className={styles.field}>
      <span>{label}{required && <i>*</i>}</span>
      <input type={type} required={required} />
    </label>
  );
}

function TextField({ label }: { label: string }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <textarea rows={4} />
    </label>
  );
}

function SelectField({ label, options }: { label: string; options: string[] }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <select defaultValue="">
        <option value="" disabled />
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

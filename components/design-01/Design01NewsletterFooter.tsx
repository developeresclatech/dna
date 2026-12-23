"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/shared/Reveal";
import { D1_ASSETS, D1_FOOTER_COLUMNS } from "./data";
import styles from "./Design01NewsletterFooter.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Design01NewsletterFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    setMessage("");
    window.setTimeout(() => {
      setStatus("success");
      setMessage("You're on the DNA list — watch your inbox for the next drop.");
      setEmail("");
    }, 320);
  };

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <Reveal>
        <section id="newsletter" className={styles.newsletter} data-header-theme="dark">
          <div className={styles.newsletterInner}>
            <div className={styles.newsletterCopy}>
              <p className={styles.listEyebrow}>The DNA list</p>
              <h2 className={styles.listHeading}>
                <span>Want more?</span>
                <span>Say less.</span>
              </h2>
              <p className={styles.listSub}>
                Collection announcements and notes from DNA Originals.
              </p>
            </div>

            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <div className={styles.inputRow}>
                <label htmlFor="d1-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="d1-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") {
                      setStatus("idle");
                      setMessage("");
                    }
                  }}
                  placeholder="Email address"
                  aria-invalid={status === "error"}
                  className={styles.input}
                />
                <button
                  type="submit"
                  className={styles.submit}
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Joining..." : "Sign up"}
                </button>
              </div>
              <p
                className={status === "error" ? styles.errorMsg : styles.confirm}
                role="status"
                aria-live="polite"
              >
                {message}
              </p>
            </form>
          </div>
        </section>
      </Reveal>

      <footer className={styles.footer} data-header-theme="dark">
        <div className={styles.footerTop}>
          <div className={styles.brandCol}>
            <a href="#top" className={styles.footerLogoLink} aria-label="DNA Originals home">
              <span className={styles.footerLogoCrop}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={D1_ASSETS.logoWhite} alt="DNA Originals" className={styles.footerLogoImg} />
              </span>
            </a>
            <p className={styles.tagline}>
              Independent streetwear, shaped by vintage culture and made in Miami.
            </p>
          </div>

          <div className={styles.columns}>
            {D1_FOOTER_COLUMNS.map((col) => {
              const isOpen = Boolean(openGroups[col.id]);
              return (
                <div key={col.id} className={styles.column}>
                  <h3 className={styles.colHeadingDesktop}>{col.heading}</h3>
                  <button
                    type="button"
                    className={styles.colHeadingMobile}
                    aria-expanded={isOpen}
                    aria-controls={`d1-foot-${col.id}`}
                    onClick={() => toggleGroup(col.id)}
                  >
                    <span>{col.heading}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                  <ul
                    id={`d1-foot-${col.id}`}
                    className={styles.linkList}
                    data-open={isOpen}
                  >
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                          className={styles.footerLink}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.wordmarkWrap} aria-hidden="true">
          <p className={styles.wordmark}>
            DNA<span className={styles.wordmarkDot}>.</span> ORIGINALS
          </p>
        </div>

        <div className={styles.bottomBar}>
          <span className={styles.metaText}>© DNA Originals</span>
          <span className={styles.metaText}>Miami, Florida · USD</span>
          <a href="#top" className={styles.backToTop}>
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}

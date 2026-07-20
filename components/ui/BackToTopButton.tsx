"use client";

import { ArrowUp } from "lucide-react";
import styles from "./BackToTopButton.module.css";

const WORDS = ["Back", "to", "top"];

export function BackToTopButton() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button type="button" onClick={scrollToTop} className={styles.button} aria-label="Back to top">
      <span className={styles.viewport}>
        <span className={`${styles.text} ${styles.row}`}>
          {WORDS.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </span>
        <span className={`${styles.clone} ${styles.row}`} aria-hidden>
          {WORDS.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </span>
      </span>
      <ArrowUp className={styles.icon} />
    </button>
  );
}

import useScrollReveal from "../../hooks/useScrollReveal";
import styles from "./Newsletter.module.css";

function Newsletter() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="newsletter"
      ref={ref}
      className={`${styles.newsletter} ${isVisible ? styles.visible : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.redDoodle} aria-hidden="true">
          <svg viewBox="0 0 180 80" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M20 12C55 36 22 56 48 74M92 8C127 32 95 52 118 70"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className={styles.purpleBlob} />

        <div className={styles.copy}>
          <h2>Subscribe to our newsletter</h2>
          <p>To make your stay special and even more memorable</p>
          <button type="button" className={styles.button}>
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;

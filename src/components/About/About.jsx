import useScrollReveal from "../../hooks/useScrollReveal";
import styles from "./About.module.css";

function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="studio"
      ref={ref}
      className={`${styles.about} ${isVisible ? styles.visible : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.gridTop}>
          <div className={styles.textBlock}>
            <h2 className={styles.heading}>
              <span className={styles.underlined}>Tomorrow</span> should be
              better than <span className={styles.todayPill}>today</span>
            </h2>
            <p>
              We are a team of strategists, designers, communicators,
              researchers. Together, we believe that progress only happens when
              you refuse to play things safe.
            </p>
            <a href="#services" className={styles.readMore}>
              Read more <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className={styles.imageWrap}>
            <div className={styles.redSquare} />
            <div className={styles.photoFrame}>
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80"
                alt="Business meeting discussion"
              />
            </div>
            <div className={styles.cornerBlock} />
          </div>
        </div>

        <div className={styles.connector} aria-hidden="true">
          <svg viewBox="0 0 1100 280" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M48 170C198 42 348 252 534 214C657 190 710 20 812 24C924 29 970 116 1080 116"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className={styles.gridBottom}>
          <div className={styles.secondaryImageWrap}>
            <div className={styles.redTriangleLeft} />
            <div className={styles.secondaryPhoto}>
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
                alt="Team collaboration at a table"
              />
            </div>
            <div className={styles.redTriangleBottom} />
          </div>

          <div className={styles.textBlock}>
            <h2 className={styles.heading}>
              See how we can help you{" "}
              <span className={styles.progressUnderline}>progress</span>
            </h2>
            <p>
              We add a layer of fearless insights and action that allows change
              makers to accelerate their progress in areas such as brand, design,
              digital, communications, and social research.
            </p>
            <a href="#contact" className={styles.readMore}>
              Read more <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

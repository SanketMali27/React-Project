import { heroProfiles } from "../../data/siteContent";
import useScrollReveal from "../../hooks/useScrollReveal";
import styles from "./Hero.module.css";

function Hero() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="home"
      ref={ref}
      className={`${styles.hero} ${isVisible ? styles.visible : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.copyWrap}>
          <div className={styles.headlineFrame}>
            <div className={styles.yellowStroke} />
            <div className={styles.pinkBlob} />
            <div className={styles.purpleDiamond} />
            <div className={styles.blackSquiggle} aria-hidden="true">
              <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M10 15C34 15 31 44 54 44C77 44 72 14 96 14C111 14 113 30 113 44C113 57 109 74 96 74"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h1 className={styles.title}>
              <span>The thinkers and</span>
              <span>
                doers were changing the{" "}
                <span className={styles.statusPill}>status</span> Quo with
              </span>
            </h1>
          </div>

          <p className={styles.subtitle}>
            We are a team of strategists, designers, communicators, researchers,
            and makers. Together, we believe progress only happens when you
            refuse to play things safe.
          </p>
        </div>

        <div className={styles.profileField}>
          {heroProfiles.map((profile, index) => (
            <figure
              key={profile.name}
              className={`${styles.avatar} ${styles[`avatar${index + 1}`]}`}
            >
              <div className={styles.avatarFrame}>
                <img src={profile.image} alt={profile.name} />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;

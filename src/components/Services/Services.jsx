import { services } from "../../data/siteContent";
import useScrollReveal from "../../hooks/useScrollReveal";
import styles from "./Services.module.css";

function Services() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="services"
      ref={ref}
      className={`${styles.services} ${isVisible ? styles.visible : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.headingWrap}>
          <div className={styles.redCurve} aria-hidden="true">
            <svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M8 88C42 14 94 11 110 58C126 105 190 99 212 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h2 className={styles.heading}>
            What we <span className={styles.canPill}>can</span>{" "}
            <span className={styles.offerUnderline}>offer</span> you!
          </h2>
        </div>

        <div className={styles.list}>
          {services.map((service) => (
            <article key={service.title} className={styles.row}>
              <p className={styles.label}>{service.label}</p>
              <div className={styles.titleWrap}>
                <h3 className={styles.title}>{service.title}</h3>
                <img
                  className={styles.preview}
                  src={service.image}
                  alt={service.title}
                />
              </div>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;

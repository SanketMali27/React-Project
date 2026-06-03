import { useEffect, useState } from "react";
import { testimonials, testimonialAvatars } from "../../data/siteContent";
import useScrollReveal from "../../hooks/useScrollReveal";
import styles from "./Testimonials.module.css";

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, isVisible } = useScrollReveal();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section
      ref={ref}
      className={`${styles.testimonials} ${isVisible ? styles.visible : ""}`}
    >
      <div className={styles.container}>
        <h2 className={styles.heading}>
          <span className={styles.whatPill}>What</span> our customer says{" "}
          <span className={styles.aboutUnderline}>About Us</span>
        </h2>

        <div className={styles.stage}>
          {testimonialAvatars.map((avatar, index) => (
            <img
              key={avatar}
              className={`${styles.avatar} ${styles[`avatar${index + 1}`]}`}
              src={avatar}
              alt=""
              aria-hidden="true"
            />
          ))}

          <article className={styles.card}>
            <span className={styles.quoteMark} aria-hidden="true">
              “
            </span>
            <p className={styles.quote}>{activeTestimonial.quote}</p>
            <div className={styles.authorBlock}>
              <img src={activeTestimonial.image} alt={activeTestimonial.name} />
              <div>
                <h3>{activeTestimonial.name}</h3>
                <p>{activeTestimonial.role}</p>
              </div>
            </div>
            <div className={styles.dots}>
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  className={`${styles.dot} ${
                    index === activeIndex ? styles.dotActive : ""
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                />
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

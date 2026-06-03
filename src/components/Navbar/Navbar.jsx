import { useState } from "react";
import { navigationLinks } from "../../data/siteContent";
import styles from "./Navbar.module.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <a className={styles.logo} href="#home" aria-label="Elementum home">
          Elementum
        </a>

        <div className={styles.desktopLinks}>
          {navigationLinks.map((link) => (
            <a key={link.label} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className={`${styles.menuButton} ${isOpen ? styles.menuOpen : ""}`}
          onClick={() => setIsOpen((current) => !current)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`${styles.mobilePanel} ${isOpen ? styles.mobileVisible : ""}`}>
        {navigationLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={styles.mobileLink}
            onClick={handleLinkClick}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;

import { footerColumns } from "../../data/siteContent";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.divider} />

        <div className={styles.columns}>
          {footerColumns.map((column) => (
            <div key={column.title} className={styles.column}>
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className={styles.column}>
            <h3>Contact</h3>
            <ul className={styles.contactList}>
              <li>1498w Fulton ste, STE 2D Chicago, IL 63867.</li>
              <li>(123) 456789000</li>
              <li>
                <a href="mailto:info@elementum.com">info@elementum.com</a>
              </li>
            </ul>
          </div>
        </div>

        <p className={styles.copyright}>©2023 Elementum. All rights reserved</p>
      </div>
    </footer>
  );
}

export default Footer;

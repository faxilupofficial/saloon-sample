"use client";

import styles from "./Footer.module.css";

export default function Footer() {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <a href="#" className={styles.logo} onClick={(e) => handleLinkClick(e, "body")}>
              AURA
              <span className={styles.logoDot} />
            </a>
            <p className={styles.brandDesc}>
              Bespoke luxury grooming experiences tailored for modern lifestyles. Step in and elevate your standard.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={styles.colTitle}>Refine</h4>
            <ul className={styles.linksList}>
              <li className={styles.linkItem}>
                <a href="#about" onClick={(e) => handleLinkClick(e, "#about")}>
                  About Aura
                </a>
              </li>
              <li className={styles.linkItem}>
                <a href="#services" onClick={(e) => handleLinkClick(e, "#services")}>
                  Grooming Menu
                </a>
              </li>
              <li className={styles.linkItem}>
                <a href="#why-us" onClick={(e) => handleLinkClick(e, "#why-us")}>
                  Why Choose Us
                </a>
              </li>
              <li className={styles.linkItem}>
                <a href="#pricing" onClick={(e) => handleLinkClick(e, "#pricing")}>
                  Pricing Sheet
                </a>
              </li>
            </ul>
          </div>

          {/* Utility Links */}
          <div>
            <h4 className={styles.colTitle}>Support</h4>
            <ul className={styles.linksList}>
              <li className={styles.linkItem}>
                <a href="#booking" onClick={(e) => handleLinkClick(e, "#booking")}>
                  Book Appointment
                </a>
              </li>
              <li className={styles.linkItem}>
                <a href="#gallery" onClick={(e) => handleLinkClick(e, "#gallery")}>
                  Work Gallery
                </a>
              </li>
              <li className={styles.linkItem}>
                <a href="#reviews" onClick={(e) => handleLinkClick(e, "#reviews")}>
                  Client Reviews
                </a>
              </li>
              <li className={styles.linkItem}>
                <a href="#contact" onClick={(e) => handleLinkClick(e, "#contact")}>
                  Contact & Map
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className={styles.colTitle}>Contact</h4>
            <div className={styles.contactInfo}>
              <p className={styles.contactText}>
                742 Luxe Avenue, Suite 100,<br />
                Metro Heights
              </p>
              <p className={styles.contactText}>
                +1 (555) 123-4567<br />
                concierge@aurasalon.com
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} AURA Luxury Salon. All rights reserved.
          </p>
          <p className={styles.credits}>
            Designed with excellence by{" "}
            <a
              href="#"
              className={styles.creditLink}
              onClick={(e) => handleLinkClick(e, "body")}
            >
              Antigravity Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import styles from "./Contact.module.css";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Navigation,
} from "lucide-react";

export default function Contact() {
  const socialLinks = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      ),
      href: "https://instagram.com",
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
        </svg>
      ),
      href: "https://facebook.com",
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
        </svg>
      ),
      href: "https://twitter.com",
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
        </svg>
      ),
      href: "https://youtube.com",
    },
  ];

  const handleMapClick = () => {
    // Open Google Maps search in new tab
    window.open(
      "https://www.google.com/maps/search/?api=1&query=742+Luxe+Avenue+Heights",
      "_blank"
    );
  };

  return (
    <section className={styles.contact} id="contact">
      <div className="ambient-glow" style={{ top: "30%", left: "-10%" }} />

      <div className="container">
        <div className={styles.grid}>
          {/* Left: Contact Info & Hours */}
          <div className={styles.textContent}>
            <span className={styles.tagline}>Get in Touch</span>
            <h2 className={styles.title}>Visit Aura Sanctuary</h2>
            <p className={styles.description}>
              We are located in the heart of Metro Heights. Reach out to our concierge 
              for custom booking requests, corporate package inquiries, or group sessions.
            </p>

            {/* Contact Details */}
            <div className={styles.detailsList}>
              <div className={styles.detailItem}>
                <div className={styles.iconWrapper}>
                  <MapPin size={20} />
                </div>
                <div className={styles.detailInfo}>
                  <span className={styles.detailLabel}>Our Location</span>
                  <span className={styles.detailValue}>
                    742 Luxe Avenue, Suite 100, Metro Heights
                  </span>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div className={styles.iconWrapper}>
                  <Phone size={20} />
                </div>
                <div className={styles.detailInfo}>
                  <span className={styles.detailLabel}>Direct Line</span>
                  <span className={styles.detailValue}>+1 (555) 123-4567</span>
                </div>
              </div>

              <div className={styles.detailItem}>
                <div className={styles.iconWrapper}>
                  <Mail size={20} />
                </div>
                <div className={styles.detailInfo}>
                  <span className={styles.detailLabel}>Enquiries</span>
                  <span className={styles.detailValue}>concierge@aurasalon.com</span>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className={styles.hoursCard}>
              <h3 className={styles.hoursTitle}>
                <Clock
                  size={18}
                  style={{
                    display: "inline",
                    marginRight: "8px",
                    verticalAlign: "text-bottom",
                    color: "var(--accent-cyan)",
                  }}
                />
                Business Hours
              </h3>
              <div className={styles.hoursRow}>
                <span className={styles.day}>Monday - Friday</span>
                <span className={styles.time}>10:00 AM - 09:00 PM</span>
              </div>
              <div className={styles.hoursRow}>
                <span className={styles.day}>Saturday</span>
                <span className={styles.time}>09:00 AM - 08:00 PM</span>
              </div>
              <div className={styles.hoursRow}>
                <span className={styles.day}>Sunday</span>
                <span className={styles.time}>10:00 AM - 06:00 PM</span>
              </div>
            </div>

            {/* Socials */}
            <div className={styles.socials}>
              {socialLinks.map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Premium Styled Map Mockup */}
          <div className={styles.mapWrapper} onClick={handleMapClick}>
            {/* SVG City Blueprint map */}
            <svg
              className={styles.mapSvg}
              viewBox="0 0 800 600"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="rgba(59, 130, 246, 0.08)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="800" height="600" fill="url(#grid)" />
              {/* Diagonals and curved roads representing streets */}
              <path
                d="M-50,150 L850,150 M-50,350 L850,350 M-50,500 L850,500"
                stroke="rgba(59, 130, 246, 0.15)"
                strokeWidth="6"
                fill="none"
              />
              <path
                d="M150,-50 L150,650 M400,-50 L400,650 M650,-50 L650,650"
                stroke="rgba(59, 130, 246, 0.15)"
                strokeWidth="6"
                fill="none"
              />
              {/* Secondary roads */}
              <path
                d="M-50,220 L850,480 M200,-50 L600,650"
                stroke="rgba(6, 182, 212, 0.1)"
                strokeWidth="4"
                fill="none"
              />
              {/* Central River/Park outline */}
              <path
                d="M 50,0 Q 150,200 100,400 T 300,600"
                stroke="rgba(59, 130, 246, 0.05)"
                strokeWidth="32"
                fill="none"
              />
            </svg>

            {/* Radial overlay */}
            <div className={styles.mapOverlay} />

            {/* Marker Card Info Balloon */}
            <div className={styles.mapCard}>
              <h4 className={styles.mapCardTitle}>AURA SALON</h4>
              <p className={styles.mapCardAddress}>
                742 Luxe Avenue, Suite 100, Metro Heights
              </p>
              <span className={styles.mapCardLink}>
                <Navigation size={12} />
                Get Directions
              </span>
            </div>

            {/* Pulsing beacon representing Aura */}
            <div className={styles.markerContainer}>
              <div className={styles.beaconRing} />
              <div className={styles.beaconRing2} />
              <div className={styles.beaconDot} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import styles from "./Offers.module.css";
import { Tag, Calendar } from "lucide-react";

export default function Offers() {
  const offersData = [
    {
      title: "First Visit Promo",
      discount: "20% OFF",
      desc: "Welcome to AURA. Enjoy a premium discount on your first signature styling or grooming service. Experience the difference.",
      code: "WELCOME20",
      badgeClass: styles.badgeCyan,
      badgeText: "New Client",
    },
    {
      title: "Signature Combo",
      discount: "Save $15",
      desc: "Combine our Signature Haircut and Beard Sculpting. Get a hot towel straight-razor shave, conditioning, and wash.",
      code: "COMBODUO",
      badgeClass: styles.badgeBlue,
      badgeText: "Popular",
    },
    {
      title: "Seasonal Refresh",
      discount: "15% OFF",
      desc: "Elevate your skin & scalp health. Get 15% off any organic hair spa or charcoal face facial treatment during this season.",
      code: "REFRESH15",
      badgeClass: styles.badgeGold,
      badgeText: "Limited Time",
    },
  ];

  const handleBookRedirect = (e) => {
    e.preventDefault();
    const element = document.querySelector("#booking");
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
    <section className={styles.offers} id="offers">
      <div className="ambient-glow" style={{ top: "10%", right: "-10%" }} />
      <div className="ambient-glow-cyan" style={{ bottom: "25%", left: "-5%" }} />

      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tagline}>Exclusive Deals</span>
          <h2 className={styles.title}>Special Indulgences</h2>
          <p className={styles.subtitle}>
            Take advantage of our limited-time promotions and custom grooming combos curated for your lifestyle.
          </p>
        </div>

        {/* Offers Grid */}
        <div className={styles.grid}>
          {offersData.map((offer, index) => (
            <div key={index} className={styles.card}>
              <div className={`${styles.badge} ${offer.badgeClass}`}>
                {offer.badgeText}
              </div>
              <span className={styles.offerTitle}>{offer.title}</span>
              <h3 className={styles.discount}>{offer.discount}</h3>
              <p className={styles.description}>{offer.desc}</p>
              <div className={styles.promoCode}>
                Code: {offer.code}
              </div>
              <a
                href="#booking"
                className={`btn-primary ${styles.cta}`}
                onClick={handleBookRedirect}
              >
                <Calendar size={16} />
                Claim & Book
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

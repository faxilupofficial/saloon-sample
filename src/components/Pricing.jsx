"use client";

import styles from "./Pricing.module.css";
import { Scissors, Sparkles, Crown } from "lucide-react";

export default function Pricing() {
  const priceCategories = [
    {
      title: "Hair & Styling",
      icon: <Scissors size={22} />,
      items: [
        {
          name: "Signature Haircut",
          price: "$40",
          desc: "Includes consultations, wash, blow dry, and style.",
        },
        {
          name: "Beard Sculpting",
          price: "$30",
          desc: "Razor detailing, beard conditioning, and hot towel.",
        },
        {
          name: "Hair & Beard Combo",
          price: "$65",
          desc: "The classic combo. Complete styling and shave.",
        },
        {
          name: "Head Massage",
          price: "$25",
          desc: "Scalp pressure massage with organic essential oils.",
        },
      ],
    },
    {
      title: "Hair Therapies",
      icon: <Sparkles size={22} />,
      items: [
        {
          name: "Organic Hair Spa",
          price: "$55",
          desc: "Steam treatment, root massage, and mask.",
        },
        {
          name: "Charcoal Face Facial",
          price: "$45",
          desc: "Deep cleansing, blackhead extraction, and hydration.",
        },
        {
          name: "Global Hair Coloring",
          price: "$70",
          desc: "Ammonia-free organic colors for complete grey cover.",
        },
        {
          name: "Scalp Purifying Spa",
          price: "$50",
          desc: "Exfoliation and moisturizing for dandruff relief.",
        },
      ],
    },
    {
      title: "Luxury Packages",
      icon: <Crown size={22} />,
      items: [
        {
          name: "Executive Groom",
          price: "$80",
          desc: "Haircut, beard trim, and standard facial cleanup.",
        },
        {
          name: "Aura Elite Package",
          price: "$95",
          desc: "Signature cut, beard sculpt, hair spa, and scalp massage.",
        },
        {
          name: "Bridal / Groom Pack",
          price: "$120",
          desc: "Bespoke styling, skin prep, and detailing for events.",
        },
        {
          name: "Royal Indulgence",
          price: "$150",
          desc: "All-inclusive premium therapy, haircut, facial, and mani-pedi.",
        },
      ],
    },
  ];

  return (
    <section className={styles.pricing} id="pricing">
      {/* Background ambient glows */}
      <div className="ambient-glow" style={{ top: "35%", right: "-10%" }} />
      <div className="ambient-glow-cyan" style={{ bottom: "10%", left: "-10%" }} />

      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tagline}>Pricing Menu</span>
          <h2 className={styles.title}>Transparent Luxury</h2>
          <p className={styles.subtitle}>
            Bespoke groom styling at comfortable price points. No hidden charges, only premium quality.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className={styles.grid}>
          {priceCategories.map((category, index) => (
            <div key={index} className={styles.categoryCard}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}>{category.icon}</div>
                <h3 className={styles.categoryTitle}>{category.title}</h3>
              </div>
              <div className={styles.list}>
                {category.items.map((item, itemIdx) => (
                  <div key={itemIdx} className={styles.item}>
                    <div className={styles.itemHeader}>
                      <span className={styles.itemName}>{item.name}</span>
                      <span className={styles.dots} />
                      <span className={styles.price}>{item.price}</span>
                    </div>
                    <p className={styles.itemDesc}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

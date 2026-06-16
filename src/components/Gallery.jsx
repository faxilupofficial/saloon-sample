"use client";

import { useState } from "react";
import styles from "./Gallery.module.css";
import { X, Search } from "lucide-react";

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [activeItem, setActiveItem] = useState(null);

  const galleryItems = [
    {
      id: 1,
      image: "/salon_about.png",
      category: "styling",
      title: "Precision Crop & Lineup",
      desc: "Advanced textured crop with structured low skin fade.",
      spanClass: styles.span8,
    },
    {
      id: 2,
      image: "/salon_hero.png",
      category: "interior",
      title: "Grooming Stations",
      desc: "Custom marble desks and soft ambient blue setup.",
      spanClass: styles.span4,
    },
    {
      id: 3,
      image: "/salon_interior.png",
      category: "interior",
      title: "The Lounge Room",
      desc: "Relaxing zone featuring velvet seating and premium refreshments.",
      spanClass: styles.span4,
    },
    {
      id: 4,
      image: "/salon_ba.png",
      category: "transformations",
      title: "Complete Transformation",
      desc: "From messy overgrowth to a clean textured executive trim.",
      spanClass: styles.span8,
    },
  ];

  const filteredItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  const openLightbox = (item) => {
    setActiveItem(item);
    document.body.style.overflow = "hidden"; // Prevent background scroll
  };

  const closeLightbox = () => {
    setActiveItem(null);
    document.body.style.overflow = ""; // Re-enable scroll
  };

  const filters = [
    { id: "all", label: "All Works" },
    { id: "styling", label: "Hair Styling" },
    { id: "interior", label: "Salon Interior" },
    { id: "transformations", label: "Transformations" },
  ];

  return (
    <section className={styles.gallery} id="gallery">
      {/* Background Glow */}
      <div className="ambient-glow" style={{ top: "40%", left: "-10%" }} />

      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tagline}>Showcase</span>
          <h2 className={styles.title}>Visual Masterpieces</h2>
          <p className={styles.subtitle}>
            Take a look at some of our finest transformations, precision cuts, and the luxury atmosphere that awaits you.
          </p>
        </div>

        {/* Filters */}
        <div className={styles.filterBar}>
          {filters.map((f) => (
            <button
              key={f.id}
              className={`${styles.filterBtn} ${
                filter === f.id ? styles.activeFilterBtn : ""
              }`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className={styles.grid}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`${styles.item} ${item.spanClass}`}
              onClick={() => openLightbox(item)}
            >
              <img src={item.image} alt={item.title} className={styles.image} />
              <div className={styles.overlay}>
                <span className={styles.category}>{item.category}</span>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <div
        className={`${styles.lightbox} ${
          activeItem ? styles.lightboxActive : ""
        }`}
        onClick={closeLightbox}
      >
        {activeItem && (
          <>
            <button className={styles.lightboxClose} onClick={closeLightbox}>
              <X size={24} />
            </button>
            <div
              className={styles.lightboxContent}
              onClick={(e) => e.stopPropagation()} // Stop closing on image click
            >
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className={styles.lightboxImage}
              />
              <div className={styles.lightboxCaption}>
                <span className={styles.category} style={{ fontSize: "0.9rem" }}>
                  {activeItem.category}
                </span>
                <h3 className={styles.lightboxTitle}>{activeItem.title}</h3>
                <p className={styles.lightboxDesc}>{activeItem.desc}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

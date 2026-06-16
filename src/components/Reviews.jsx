"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./Reviews.module.css";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const autoPlayRef = useRef();

  const reviewsData = [
    {
      name: "Marcus Vance",
      role: "Corporate Executive",
      initials: "MV",
      rating: 5,
      comment:
        "The Attention to detail at AURA is unmatched. The signature haircut is a precision work of art, and the styling advice tailored to my shape was spot on. Easily the best premium grooming service in town.",
    },
    {
      name: "Darian Pierce",
      role: "Creative Director",
      initials: "DP",
      rating: 5,
      comment:
        "The ambiance immediately sets the tone—relaxing monitor-blue tones, clean luxury environment. The Elite Package was fantastic; the scalp spa and hair sculpt were incredibly refreshing. A absolute recommendation.",
    },
    {
      name: "Julian Kross",
      role: "Software Architect",
      initials: "JK",
      rating: 5,
      comment:
        "I highly value hygiene and professionalism. AURA exceeds expectations on both. Tools are unpacked from sterilization bags right in front of you. Extremely skilled barbers and premium refreshments.",
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === reviewsData.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? reviewsData.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    autoPlayRef.current = nextSlide;
  });

  useEffect(() => {
    const play = () => {
      autoPlayRef.current();
    };

    const interval = setInterval(play, 6000); // Slow premium auto-glide
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.reviews} id="reviews">
      <div className="ambient-glow" style={{ top: "20%", left: "-10%" }} />

      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tagline}>Testimonials</span>
          <h2 className={styles.title}>Client Experiences</h2>
          <p className={styles.subtitle}>
            Hear what our esteemed clients say about their bespoke styling journeys at AURA.
          </p>
        </div>

        {/* Carousel */}
        <div className={styles.carouselContainer}>
          <div className={styles.viewport}>
            <div
              className={styles.track}
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {reviewsData.map((review, idx) => (
                <div key={idx} className={styles.slide}>
                  <div className={styles.card}>
                    <div className={styles.quoteIcon}>“</div>
                    {/* Stars */}
                    <div className={styles.stars}>
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={18} fill="currentColor" />
                      ))}
                    </div>
                    {/* Review text */}
                    <p className={styles.comment}>"{review.comment}"</p>
                    {/* Author */}
                    <div className={styles.author}>
                      <div className={styles.avatar}>{review.initials}</div>
                      <div className={styles.authorInfo}>
                        <span className={styles.name}>{review.name}</span>
                        <span className={styles.role}>{review.role}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className={styles.controls}>
            {/* Dots */}
            <div className={styles.dots}>
              {reviewsData.map((_, idx) => (
                <div
                  key={idx}
                  className={`${styles.dot} ${
                    activeIndex === idx ? styles.activeDot : ""
                  }`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className={styles.arrows}>
              <button
                className={styles.arrowBtn}
                onClick={prevSlide}
                aria-label="Previous Review"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                className={styles.arrowBtn}
                onClick={nextSlide}
                aria-label="Next Review"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

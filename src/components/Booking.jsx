"use client";

import { useState } from "react";
import styles from "./Booking.module.css";
import { CheckCircle, Calendar, Phone, User, Clock, Scissors, ArrowRight } from "lucide-react";

export default function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    "Signature Haircut",
    "Beard Styling & Shave",
    "Revitalizing Hair Spa",
    "High-End Hair Coloring",
    "Facial Treatments",
    "Therapeutic Head Massage",
    "Bridal & Groom Packages",
    "Aura Premium Grooming",
  ];

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = "Name is required.";
    } else if (formData.name.trim().length < 2) {
      tempErrors.name = "Name must be at least 2 characters.";
    }

    const phoneRegex = /^\+?[0-9]{10,14}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ""))) {
      tempErrors.phone = "Please enter a valid phone number (at least 10 digits).";
    }

    if (!formData.service) {
      tempErrors.service = "Please select a service.";
    }

    if (!formData.date) {
      tempErrors.date = "Please select a date.";
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        tempErrors.date = "Appointment date cannot be in the past.";
      }
    }

    if (!formData.time) {
      tempErrors.time = "Please select a preferred time.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      service: "",
      date: "",
      time: "",
    });
    setIsSubmitted(false);
  };

  // Get current date string (YYYY-MM-DD) for min date constraint
  const getTodayString = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, "0");
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const yyyy = today.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <section className={styles.booking} id="booking">
      <div className="ambient-glow" style={{ bottom: "5%", left: "15%" }} />

      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tagline}>Reservations</span>
          <h2 className={styles.title}>Book Your Experience</h2>
          <p className={styles.subtitle}>
            Secure your preferred grooming slot. Our concierge will contact you shortly to confirm your booking.
          </p>
        </div>

        {/* Booking Card */}
        <div className={styles.formCard}>
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.formGrid}>
                {/* Name */}
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.label}>
                    <span className={styles.labelDot} />
                    <User size={14} style={{ color: "var(--accent-cyan)" }} />
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className={styles.input}
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                  {errors.name && <span className={styles.errorText}>{errors.name}</span>}
                </div>

                {/* Phone */}
                <div className={styles.formGroup}>
                  <label htmlFor="phone" className={styles.label}>
                    <span className={styles.labelDot} />
                    <Phone size={14} style={{ color: "var(--accent-cyan)" }} />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className={styles.input}
                    placeholder="e.g. 9876543210"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                  {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
                </div>

                {/* Service Select */}
                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                  <label htmlFor="service" className={styles.label}>
                    <span className={styles.labelDot} />
                    <Scissors size={14} style={{ color: "var(--accent-cyan)" }} />
                    Select Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    className={styles.select}
                    value={formData.service}
                    onChange={handleInputChange}
                  >
                    <option value="">Choose a service...</option>
                    {services.map((service, idx) => (
                      <option key={idx} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {errors.service && <span className={styles.errorText}>{errors.service}</span>}
                </div>

                {/* Date */}
                <div className={styles.formGroup}>
                  <label htmlFor="date" className={styles.label}>
                    <span className={styles.labelDot} />
                    <Calendar size={14} style={{ color: "var(--accent-cyan)" }} />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    min={getTodayString()}
                    className={styles.input}
                    value={formData.date}
                    onChange={handleInputChange}
                  />
                  {errors.date && <span className={styles.errorText}>{errors.date}</span>}
                </div>

                {/* Time */}
                <div className={styles.formGroup}>
                  <label htmlFor="time" className={styles.label}>
                    <span className={styles.labelDot} />
                    <Clock size={14} style={{ color: "var(--accent-cyan)" }} />
                    Preferred Time
                  </label>
                  <select
                    id="time"
                    name="time"
                    className={styles.select}
                    value={formData.time}
                    onChange={handleInputChange}
                  >
                    <option value="">Choose time...</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="01:00 PM">01:00 PM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                    <option value="07:00 PM">07:00 PM</option>
                    <option value="08:00 PM">08:00 PM</option>
                  </select>
                  {errors.time && <span className={styles.errorText}>{errors.time}</span>}
                </div>
              </div>

              {/* Submit */}
              <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
                Confirm Reservation
                <ArrowRight size={18} />
              </button>
            </form>
          ) : (
            /* Success confirmation panel */
            <div className={styles.successCard}>
              <div className={styles.successIcon}>
                <CheckCircle size={36} />
              </div>
              <h3 className={styles.successTitle}>Reservation Requested</h3>
              <p className={styles.successDesc}>
                Thank you, <strong>{formData.name}</strong>. Your appointment request has been logged.
                We have sent details to your device, and our team will contact you shortly to confirm.
              </p>
              <div className={styles.detailsBox}>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Service</span>
                  <span className={styles.detailValue}>{formData.service}</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Date</span>
                  <span className={styles.detailValue}>{formData.date}</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Time Slot</span>
                  <span className={styles.detailValue}>{formData.time}</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Phone Contact</span>
                  <span className={styles.detailValue}>{formData.phone}</span>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="btn-secondary"
                style={{ marginTop: "16px" }}
              >
                Book Another Appointment
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

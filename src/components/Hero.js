import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import "./Hero.css";

import heroImage from "../assets/outdoor_wide/DJI_20260920170246_0595_D.JPG";

const Hero = () => {
  const navigate = useNavigate();
  const heroRef = useRef(null);

  useEffect(() => {
    const heroElement = heroRef.current;
    if (!heroElement) return;

    const image = heroElement.querySelector(".hero-bg-image");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(image, { scale: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(image, {
        scale: 1.16,
        y: "-1.5%",
        duration: 10,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        transformOrigin: "center center",
      });
    }, heroElement);

    return () => ctx.revert();
  }, []);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    navigate("/contact");
  };

  return (
    <section className="hero-section" ref={heroRef} data-no-reveal>
      {/* Background Image */}
      <img
        className="hero-bg-image"
        src={heroImage}
        alt="King 11 Resort aerial view"
        fetchPriority="high"
      />

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Text Content */}
      <div className="hero-content">
        <span className="hero-eyebrow">WELCOME TO OUR RETREAT</span>

        <h1 className="hero-heading">
          Experience Comfort.
          <br />
          Discover Serenity.
        </h1>

        <p className="hero-description">
          Escape the ordinary and experience thoughtfully designed spaces,
          exceptional hospitality, and unforgettable moments.
        </p>
      </div>

      {/* Booking Form */}
      <div className="hero-booking-wrapper">
        <form className="hero-booking-form" onSubmit={handleBookingSubmit}>
          {/* Name */}
          <div className="hero-form-field hero-name-field">
            <label htmlFor="hero-name">NAME</label>
            <input
              id="hero-name"
              type="text"
              placeholder="Your Name"
              autoComplete="name"
            />
          </div>

          {/* Email */}
          <div className="hero-form-field hero-email-field">
            <label htmlFor="hero-email">EMAIL</label>
            <input
              id="hero-email"
              type="email"
              placeholder="Your Email"
              autoComplete="email"
            />
          </div>

          {/* Room Type */}
          <div className="hero-form-field hero-room-field">
            <label htmlFor="hero-room">ROOM TYPE</label>
            <select id="hero-room" defaultValue="">
              <option value="" disabled>
                Select a room...
              </option>
              <option value="deluxe">Deluxe Room</option>
              <option value="suite">Executive Suite</option>
              <option value="premium">Premium Suite</option>
              <option value="presidential">Presidential Suite</option>
            </select>
          </div>

          {/* Check In (hidden on phones) */}
          <div className="hero-form-field hero-date-field hero-checkin-field hero-extra-field">
            <label htmlFor="hero-checkin">CHECK IN</label>
            <input id="hero-checkin" type="date" />
          </div>

          {/* Check Out (hidden on phones) */}
          <div className="hero-form-field hero-date-field hero-checkout-field hero-extra-field">
            <label htmlFor="hero-checkout">CHECK OUT</label>
            <input id="hero-checkout" type="date" />
          </div>

          {/* Adults (hidden on phones) */}
          <div className="hero-form-field hero-small-field hero-adults-field hero-extra-field">
            <label htmlFor="hero-adults">ADULTS</label>
            <select id="hero-adults" defaultValue="1">
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
            </select>
          </div>

          {/* Children (hidden on phones) */}
          <div className="hero-form-field hero-small-field hero-children-field hero-extra-field">
            <label htmlFor="hero-children">CHILDREN</label>
            <select id="hero-children" defaultValue="0">
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </div>

          {/* Submit */}
          <button type="submit" className="hero-booking-button">
            REQUEST BOOKING
          </button>
        </form>
      </div>
    </section>
  );
};

export default Hero;
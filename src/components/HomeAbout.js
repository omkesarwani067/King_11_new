
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./HomeAbout.css";

import mainAboutVideo from "../assets/video/about_video.MP4";
import smallAboutVideo from "../assets/video/about-small.MP4";

const HomeAbout = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.classList.add("h-about-visible");
      return;
    }

    if (!("IntersectionObserver" in window)) {
      section.classList.add("h-about-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("h-about-visible");
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="h-about container"
      ref={sectionRef}
    >
      <div className="h-about-container">

        {/* LEFT MEDIA AREA */}
        <div className="h-about-media">

          {/* Main Video */}
          <div className="h-about-main-media h-about-clip-main">
            <video
              className="h-about-main-video"
              src={mainAboutVideo}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

          {/* Luxury Badge */}
          <div className="h-about-badge h-about-reveal-item">
            <span className="h-about-badge-number">II</span>
            <span className="h-about-badge-text">
              YEARS OF LUXURY
            </span>
          </div>

          {/* Bottom Right Video */}
          <div className="h-about-small-media h-about-clip-small">
            <video
              className="h-about-small-video"
              src={smallAboutVideo}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="h-about-content">

          {/* Eyebrow */}
          <div className="h-about-eyebrow h-about-reveal-item">
            <span className="h-about-eyebrow-line"></span>
            <span>OUR STORY</span>
            <span className="h-about-eyebrow-line"></span>
          </div>

          {/* Heading */}
          <h2 className="h-about-heading h-about-reveal-item section-heading">
            Where Luxury Meets
            <br />
            Nature
          </h2>

          {/* Intro */}
          <p className="h-about-intro h-about-reveal-item">
            Built on the belief that true luxury is found in stillness,
            King 11 Resort offers a rare harmony between refined comfort
            and the wild beauty of nature.
          </p>

          {/* Description */}
          <p className="h-about-description h-about-reveal-item">
            Since our founding, we have dedicated every stone and suite
            to crafting experiences that go beyond the ordinary. Surrounded
            by pristine landscapes, ancient trees and open skies, King 11
            is not merely a destination — it is a return to the things
            that matter most: rest, beauty, and belonging.
          </p>

          {/* Statistics */}
          <div className="h-about-stats h-about-reveal-item">

            <div className="h-about-stat">
              <span className="h-about-stat-number">500+</span>
              <span className="h-about-stat-label">
                HAPPY GUESTS
              </span>
            </div>

            <div className="h-about-stat">
              <span className="h-about-stat-number">24</span>
              <span className="h-about-stat-label">
                LUXURY SUITES
              </span>
            </div>

            <div className="h-about-stat">
              <span className="h-about-stat-number">4.9</span>
              <span className="h-about-stat-label">
                GUEST RATING
              </span>
            </div>

          </div>

          {/* Action Button */}
          <div className="h-about-action h-about-reveal-item">
            <Link to="/about" className="h-about-button">
              <span>DISCOVER OUR STORY</span>
              <span className="h-about-button-arrow">→</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HomeAbout;

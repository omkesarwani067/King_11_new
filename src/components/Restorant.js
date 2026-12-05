
import React, { useEffect, useRef } from "react";
import "./Restorant.css";

const Restorant = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      section.classList.add("restaurant-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("restaurant-visible");
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.65,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="restaurant-section"
      ref={sectionRef}
      data-no-reveal
    >
      {/* LEFT - RESTAURANT CONTENT */}
      <div className="restaurant-content">
        <div className="restaurant-content-inner">

          <span className="restaurant-eyebrow restaurant-reveal-item">
            — RESTAURANT —
          </span>

          <h2 className="restaurant-reveal-item section-heading">
            Dine, Relax
            <br />
            & Savour
          </h2>

          <p className="restaurant-description restaurant-reveal-item">
            Experience a delightful dining journey with carefully crafted
            cuisine, elegant surroundings, and warm hospitality. Every dish
            is prepared with passion to make your stay truly memorable.
          </p>

          <div className="restaurant-features">
            <div className="restaurant-feature restaurant-feature-reveal">
              <span className="feature-icon">♨</span>
              <span>
                Delicious
                <br />
                Cuisine
              </span>
            </div>

            <div className="restaurant-feature restaurant-feature-reveal">
              <span className="feature-icon">☼</span>
              <span>
                Elegant
                <br />
                Ambience
              </span>
            </div>

            <div className="restaurant-feature restaurant-feature-reveal">
              <span className="feature-icon">≋</span>
              <span>
                Premium
                <br />
                Dining
              </span>
            </div>
          </div>

          <button className="restaurant-button restaurant-reveal-item">
            EXPLORE RESTAURANT
            <span>→</span>
          </button>

        </div>
      </div>

      {/* RIGHT - IMAGE */}
      <div className="restaurant-image restaurant-reveal-image">
        <img
          src={require("../assets/Dining/DSC05862.JPG")}
          alt="King 11 Resort restaurant dining area with elegant table settings and warm ambiance"
          loading="lazy"
        />
      </div>

    </section>
  );
};

export default Restorant;

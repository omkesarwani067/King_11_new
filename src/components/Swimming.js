
import React, { useEffect, useRef } from "react";
import "./Swimming.css";

const Swimming = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      section.classList.add("swimming-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("swimming-visible");
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.65,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="swimming-section"
      ref={sectionRef}
      data-no-reveal
    >
      {/* LEFT - SWIMMING IMAGE */}
      <div className="swimming-image swimming-reveal-image">
        <img
          src={require("../assets/outdoor_wide/DSC05925.JPG")}
          alt="King 11 Resort outdoor swimming pool surrounded by lush landscaped gardens"
          loading="lazy"
        />
      </div>

      {/* RIGHT - SWIMMING CONTENT */}
      <div className="swimming-content">
        <div className="swimming-content-inner">

          <span className="swimming-eyebrow swimming-reveal-item">
            — SWIMMING POOL —
          </span>

          <h2 className="swimming-reveal-item section-heading">
            Relax & Rejuvenate
            <br />
            by the Pool
          </h2>

          <p className="swimming-description swimming-reveal-item">
            Dive into tranquility at our beautifully designed swimming pool.
            Surrounded by lush landscapes and comfortable lounging areas,
            it is the perfect place to unwind, refresh and enjoy your stay.
          </p>

          <div className="swimming-features swimming-reveal-item">

            <div className="swimming-feature swimming-feature-reveal">
              <span className="swimming-feature-icon">♒</span>
              <span>
                Spacious
                <br />
                Pool Area
              </span>
            </div>

            <div className="swimming-feature swimming-feature-reveal">
              <span className="swimming-feature-icon">☼</span>
              <span>
                Comfortable
                <br />
                Lounge Setting
              </span>
            </div>

            <div className="swimming-feature swimming-feature-reveal">
              <span className="swimming-feature-icon">≋</span>
              <span>
                Clean & Well
                <br />
                Maintained
              </span>
            </div>

          </div>

          <button className="swimming-button swimming-reveal-item">
            EXPLORE FACILITIES
            <span>→</span>
          </button>

        </div>
      </div>
    </section>
  );
};

export default Swimming;

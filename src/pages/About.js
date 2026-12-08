import React, { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import PageBanner from "../components/PageBanner";
import FAQ from "../components/FAQ";

import { FaBed, FaLeaf, FaConciergeBell } from "react-icons/fa";

import "./About.css";

/* =========================================
   STATIC DATA (module scope = stable refs)
========================================= */

const aboutImages = [
  require("../assets/Reception/DSC05843.JPG"),
  require("../assets/outdoor_wide/DSC05925.JPG"),
  require("../assets/outdoor_wide/DJI_20260920170213_0594_D.JPG"),
  require("../assets/Dining/DSC05857.JPG"),
];

const bannerImage = require("../assets/outdoor_wide/DJI_20260920170134_0593_D.JPG");

const amenitiesData = [
  {
    title: "Luxury Living",
    image: require("../assets/Rooms/DSC05802.JPG"),
    alt: "Luxury living room and suite interior at King 11 Resort",
  },
  {
    title: "Swimming Pool",
    image: require("../assets/outdoor_wide/DSC05925.JPG"),
    alt: "King 11 Resort outdoor swimming pool and recreational area",
  },
  {
    title: "Restaurant",
    image: require("../assets/Dining/DSC05868.JPG"),
    alt: "Fine dining restaurant interior at King 11 Resort with elegant decor",
  },
  {
    title: "Garden",
    image: require("../assets/outdoor_wide/DSC05901.JPG"),
    alt: "Lush green garden and landscaped outdoor area at King 11 Resort",
  },
  {
    title: "Sports & Recreation",
    image: require("../assets/outdoor_wide/kitty2.JPG"),
    alt: "Sports and recreation facilities at King 11 Resort",
  },
];

const features = [
  { icon: <FaBed />, lines: ["Premium", "Accommodation"] },
  { icon: <FaLeaf />, lines: ["Lush Green", "Surroundings"] },
  { icon: <FaConciergeBell />, lines: ["Exceptional", "Hospitality"] },
];

/* =========================================
   MOTION VARIANTS
========================================= */

const EASE = [0.22, 1, 0.36, 1];

const stagger = (gap = 0.12, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const VIEW = { once: true, amount: 0.2 };

const About = () => {
  const [activeStoryImg, setActiveStoryImg] = useState(0);
  const [activeAmenity, setActiveAmenity] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="about-page">
        {/* PAGE BANNER */}
        <PageBanner
          backgroundImage={bannerImage}
          title="About Us"
          homeLink="/"
          homeText="Home"
          currentPage="About Us"
        />

        {/* ABOUT STORY SECTION */}
        <section className="about-section-1">
          <div className="about-section-1-container">
            {/* LEFT IMAGE AREA */}
            <motion.div
              className="about-section-1-gallery"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEW}
              transition={{ duration: 0.9, ease: EASE }}
            >
              {/* Main Image (stacked, cross-fade) */}
              <div className="about-section-1-main-image">
                {aboutImages.map((image, i) => (
                  <img
                    key={i}
                    src={image}
                    alt={`King 11 Resort view ${i + 1}`}
                    className={`about-main-img ${
                      activeStoryImg === i ? "active" : ""
                    }`}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                ))}
              </div>

              {/* Thumbnails */}
              <div className="about-section-1-thumbnails">
                {aboutImages.map((image, i) => (
                  <div
                    className={`about-section-1-thumbnail ${
                      activeStoryImg === i ? "active" : ""
                    }`}
                    key={i}
                    onClick={() => setActiveStoryImg(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveStoryImg(i);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`View resort image ${i + 1}`}
                  >
                    <img
                      src={image}
                      alt={`Hotel view ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT CONTENT AREA */}
            <motion.div
              className="about-section-1-content"
              variants={stagger(0.12, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={VIEW}
            >
              <motion.span
                className="about-section-1-eyebrow"
                variants={fadeUp}
              >
                OUR STORY
              </motion.span>

              <motion.h2
                className="about-story-heading section-heading"
                variants={fadeUp}
              >
                A Stay Shaped
                <br className="about-br" /> Around the King's
                <br className="about-br" /> Experience
              </motion.h2>

              <motion.p className="about-section-1-lead" variants={fadeUp}>
                Where timeless luxury, pristine nature, and warm royal
                hospitality meet to craft unforgettable memories.
              </motion.p>

              <motion.p
                className="about-section-1-description"
                variants={fadeUp}
              >
                Built on the belief that true luxury is found in stillness and
                serenity, King 11 Resort offers a rare harmony between refined
                comfort and the tranquil beauty of nature. Whether you are here
                for leisure, family vacations, corporate retreats, or joyous
                celebrations, every moment is thoughtfully curated to make your
                stay warm, comfortable, and truly exceptional.
              </motion.p>

              {/* FEATURES */}
              <motion.div
                className="about-section-1-features"
                variants={stagger(0.12)}
              >
                {features.map((f) => (
                  <motion.div
                    className="about-section-1-feature"
                    variants={fadeUp}
                    key={f.lines[0]}
                  >
                    <div className="about-section-1-feature-icon">
                      {f.icon}
                    </div>
                    <span>
                      {f.lines[0]}
                      <br />
                      {f.lines[1]}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* AMENITIES SECTION */}
        <section className="amenities-section">
          <motion.div
            className="amenities-heading"
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={VIEW}
          >
            <motion.span className="amenities-subtitle" variants={fadeUp}>
              DISCOVER MORE
            </motion.span>

            <motion.h2
              className="amenities-title section-heading"
              variants={fadeUp}
            >
              Luxury <span>Amenities</span>
            </motion.h2>

            <motion.p className="amenities-description" variants={fadeUp}>
              Experience thoughtfully designed spaces, exceptional comfort and
              premium amenities created to make every moment memorable.
            </motion.p>
          </motion.div>

          <motion.div
            className="amenities-gallery"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {amenitiesData.map((amenity, index) => (
              <motion.div
                className={`amenities-item ${
                  activeAmenity === index ? "is-active" : ""
                }`}
                key={amenity.title}
                variants={{
                  hidden: { opacity: 0, y: 44 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: EASE },
                  },
                }}
                onMouseEnter={() => setActiveAmenity(index)}
                onFocus={() => setActiveAmenity(index)}
                onClick={() => setActiveAmenity(index)}
                tabIndex={0}
              >
                <img
                  src={amenity.image}
                  alt={amenity.alt || amenity.title}
                  className="amenities-image"
                  loading="lazy"
                  decoding="async"
                />

                <div className="amenities-overlay"></div>

                {/* Collapsed vertical label (desktop/tablet only) */}
                <div className="amenities-label" aria-hidden="true">
                  {amenity.title}
                </div>

                {/* Expanded content */}
                <div className="amenities-content">
                  <span className="amenities-number">0{index + 1}</span>
                  <h3>{amenity.title}</h3>
                  <span className="amenities-view">
                    Explore
                    <span className="amenities-arrow">↗</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <FAQ />
      </div>
    </MotionConfig>
  );
};

export default About;
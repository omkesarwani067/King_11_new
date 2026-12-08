import React, { useEffect, useLayoutEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "./HomeRooms.css";

const roomsData = [
  {
    image: require("../assets/Rooms/DSC05791.JPG"),
    title: "Royal Heritage Suite",
    details: "92M² • KING BED • 4 GUESTS",
    description:
      "Spacious master suite with artisanal wood framing, plush lounge seating, and panoramic lake views from your private balcony.",
    alt: "Royal Heritage Suite - Spacious king bedroom with premium furnishings at King 11 Resort",
  },
  {
    image: require("../assets/Rooms/DSC05828.JPG"),
    title: "Garden Panorama Villa",
    details: "80M² • KING BED • 3 GUESTS",
    description:
      "An intimate sanctuary bathed in warm amber tones, featuring private garden sit-out terraces and bespoke botanical decor.",
    alt: "Garden Panorama Villa - Elegant bedroom with garden views at King 11 Resort",
  },
  {
    image: require("../assets/Rooms/DSC05814.JPG"),
    title: "Executive Horizon Suite",
    details: "70M² • QUEEN BED • 2 GUESTS",
    description:
      "Understated modern elegance with premium handwoven linens, rain shower, and golden-hour sunset vistas across the grounds.",
    alt: "Executive Horizon Suite - Modern luxury bedroom with sunset views at King 11 Resort",
  },
  {
    image: require("../assets/Rooms/DSC05823.JPG"),
    title: "Luxury Garden Villa",
    details: "88M² • KING BED • 4 GUESTS",
    description:
      "A refined private retreat surrounded by lush gardens, natural textures, and thoughtfully designed interiors.",
    alt: "Luxury Garden Villa - Premium suite surrounded by gardens at King 11 Resort",
  },
  {
    image: require("../assets/Rooms/DSC05838.JPG"),
    title: "Presidential Lake Suite",
    details: "110M² • KING BED • 4 GUESTS",
    description:
      "An expansive private suite featuring elegant interiors, generous living spaces, and uninterrupted views of the surrounding landscape.",
    alt: "Presidential Lake Suite - Grand expansive suite with lake views at King 11 Resort",
  },
];

// first 3 slides = visible on desktop: left / center / right
const POSITION_CLASS = ["is-left", "is-center", "is-right"];

const HomeRooms = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const headingRef = useRef(null);

  /* ---------- heading shift: distance to start centred (desktop only) ---------- */
  useLayoutEffect(() => {
    const setShift = () => {
      const section = sectionRef.current;
      const header = headerRef.current;
      const heading = headingRef.current;
      if (!section || !header || !heading) return;

      if (window.innerWidth < 992) {
        section.style.setProperty("--heading-shift", "0px");
        return;
      }
      const shift = (header.clientWidth - heading.offsetWidth) / 2;
      section.style.setProperty("--heading-shift", `${Math.max(shift, 0)}px`);
    };

    setShift();
    window.addEventListener("resize", setShift);
    return () => window.removeEventListener("resize", setShift);
  }, []);

  /* ---------- replay on every entry, reset when fully out of view ---------- */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      section.classList.add("is-inview");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.3) {
          section.classList.add("is-inview");
        } else if (!entry.isIntersecting) {
          section.classList.remove("is-inview");
        }
      },
      { threshold: [0, 0.3] }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="home-rooms" ref={sectionRef}>
      <div className="container home-rooms-container">
        {/* ================= HEADER =================
            Desktop: heading left, arrows right.
            Tablet/mobile: header is flattened (display: contents) so the
            arrows drop BELOW the slider. */}
        <div className="home-rooms-header" ref={headerRef}>
          <div className="home-rooms-heading-content" ref={headingRef}>
            <span className="home-rooms-eyebrow">— Luxury Suites & Villas —</span>

            <h2 className="home-rooms-title section-heading">Featured Rooms</h2>

            <p className="home-rooms-subheading">
              Discover our newly appointed suites and private villas, designed
              with natural materials and panoramic viewpoints for an
              unforgettable retreat.
            </p>
          </div>

          {/* ================= CONTROLS (square) ================= */}
          <div className="home-rooms-controls">
            <button
              type="button"
              className="home-rooms-prev"
              aria-label="Previous room"
            >
              ←
            </button>

            <button
              type="button"
              className="home-rooms-next"
              aria-label="Next room"
            >
              →
            </button>
          </div>
        </div>

        {/* ================= ROOMS SLIDER ================= */}
        <div className="home-rooms-slider-wrapper">
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".home-rooms-prev",
              nextEl: ".home-rooms-next",
            }}
            slidesPerView={3}
            slidesPerGroup={1}
            spaceBetween={24}
            speed={700}
            loop={false}
            watchOverflow={true}
            grabCursor={true}
            breakpoints={{
              0: { slidesPerView: 1, slidesPerGroup: 1, spaceBetween: 14 },
              576: { slidesPerView: 1.3, slidesPerGroup: 1, spaceBetween: 18 },
              768: { slidesPerView: 2, slidesPerGroup: 1, spaceBetween: 20 },
              992: { slidesPerView: 3, slidesPerGroup: 1, spaceBetween: 20 },
              1200: { slidesPerView: 3, slidesPerGroup: 1, spaceBetween: 24 },
            }}
            className="home-rooms-swiper"
          >
            {roomsData.map((room, index) => (
              <SwiperSlide
                key={index}
                className={`home-rooms-slide ${POSITION_CLASS[index] || ""}`}
              >
                {/* animation wrapper */}
                <div className="home-room-anim" style={{ "--i": index }}>
                  <article className="home-room-card">
                    {/* IMAGE */}
                    <div className="home-room-image-wrap">
                      <img
                        src={room.image}
                        alt={room.alt || room.title}
                        className="home-room-image"
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </div>

                    {/* CONTENT */}
                    <div className="home-room-content">
                      <h3 className="home-room-title">{room.title}</h3>

                      <div className="home-room-details">{room.details}</div>

                      <p className="home-room-description">
                        {room.description}
                      </p>

                      <a href="#rooms" className="home-room-btn">
                        EXPLORE MORE
                        <span>→</span>
                      </a>
                    </div>
                  </article>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default HomeRooms;
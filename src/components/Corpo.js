
import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import "./Corpo.css";

gsap.registerPlugin(ScrollTrigger);

const introImage = require("../assets/outdoor_wide/DJI_20260920170213_0594_D.JPG");

const events = [
  {
    title: "Wedding Venue",
    text: "Celebrate love in a beautiful setting designed for unforgettable moments.",
    image: require("../assets/Wedding/hall.jpg"),
  },
  {
    title: "Elegant Dining Experience",
    text: "Elegant evenings that celebrate success in style and sophistication.",
    image: require("../assets/Dining/DSC05857.JPG"),
  },
  {
    title: "Great Hospitality",
    text: "Create unforgettable first impressions with warm and thoughtful hospitality.",
    image: require("../assets/outdoor_wide/DSC00992.JPG"),
  },
  {
    title: "Executive Retreats",
    text: "Quiet, green surroundings that sharpen focus and strengthen leadership teams.",
    image: require("../assets/outdoor_wide/DSC05901.JPG"),
  },
  {
    title: "Team Offsites",
    text: "Open lawns, recreation and comfortable stays for teams that work better together.",
    image: require("../assets/outdoor_wide/DSC05925.JPG"),
  },
];

const pad = (number) => String(number).padStart(2, "0");

const CorporateEvents = () => {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const canvasRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    const canvas = canvasRef.current;

    if (!section || !pin || !track || !canvas) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer;
    let geometry;
    let material;
    let animationFrameActive = true;
    let resizeObserver;
    let mouseMoveHandler;

    const particleState = { progress: 0 };

    const context = gsap.context(() => {
      /* THREE JS BACKGROUND PARTICLES */

      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
        });

        renderer.setPixelRatio(
          Math.min(window.devicePixelRatio || 1, 2)
        );

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
        camera.position.z = 8;

        const particleCount = 180;

        const positions = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);
        const phases = new Float32Array(particleCount);

        for (let i = 0; i < particleCount; i++) {
          positions[i * 3] = -8 + Math.random() * 24;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
          positions[i * 3 + 2] = -4 + Math.random() * 7;

          sizes[i] = 12 + Math.random() * 35;
          phases[i] = Math.random() * Math.PI * 2;
        }

        geometry = new THREE.BufferGeometry();

        geometry.setAttribute(
          "position",
          new THREE.BufferAttribute(positions, 3)
        );

        geometry.setAttribute(
          "aSize",
          new THREE.BufferAttribute(sizes, 1)
        );

        geometry.setAttribute(
          "aPhase",
          new THREE.BufferAttribute(phases, 1)
        );

        material = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,

          uniforms: {
            uTime: { value: 0 },
            uPixelRatio: { value: renderer.getPixelRatio() },
          },

          vertexShader: `
            uniform float uTime;
            uniform float uPixelRatio;

            attribute float aSize;
            attribute float aPhase;

            varying float vAlpha;

            void main() {
              vec3 p = position;

              p.y += sin(uTime * 0.4 + aPhase) * 0.25;
              p.x += cos(uTime * 0.3 + aPhase) * 0.15;

              vec4 mv = modelViewMatrix * vec4(p, 1.0);

              vAlpha = 0.25 + 0.35 *
                (sin(uTime * 0.8 + aPhase) * 0.5 + 0.5);

              gl_PointSize = aSize * uPixelRatio * (6.0 / -mv.z);

              gl_Position = projectionMatrix * mv;
            }
          `,

          fragmentShader: `
            varying float vAlpha;

            void main() {
              float distanceFromCenter = length(gl_PointCoord - 0.5);

              float alpha = smoothstep(
                0.5,
                0.0,
                distanceFromCenter
              ) * vAlpha;

              gl_FragColor = vec4(0.77, 0.63, 0.32, alpha);
            }
          `,
        });

        const particles = new THREE.Points(geometry, material);
        scene.add(particles);

        const resize = () => {
          const width = pin.clientWidth;
          const height = pin.clientHeight;

          if (!width || !height) return;

          renderer.setSize(width, height, false);

          camera.aspect = width / height;
          camera.updateProjectionMatrix();
        };

        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(pin);

        resize();

        const mouse = { x: 0, y: 0 };

        mouseMoveHandler = (event) => {
          mouse.x = (event.clientX / window.innerWidth - 0.5) * 2;
          mouse.y = -(event.clientY / window.innerHeight - 0.5) * 2;
        };

        pin.addEventListener("pointermove", mouseMoveHandler);

        const renderParticles = (time) => {
          if (!animationFrameActive || !renderer) return;

          material.uniforms.uTime.value = reduceMotion ? 0 : time;

          particles.position.x = -particleState.progress * 7;

          camera.position.x +=
            (mouse.x * 0.6 - camera.position.x) * 0.04;

          camera.position.y +=
            (mouse.y * 0.4 - camera.position.y) * 0.04;

          camera.lookAt(0, 0, 0);

          renderer.render(scene, camera);
        };

        gsap.ticker.add(renderParticles);

        /* HORIZONTAL SCROLL */

        const getScrollDistance = () => {
          return Math.max(0, track.scrollWidth - pin.clientWidth);
        };

        const horizontalTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",

          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => "+=" + getScrollDistance(),
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,

            onUpdate: (self) => {
              particleState.progress = self.progress;
            },
          },
        });

        /* CARD IMAGE PARALLAX */

        gsap.utils.toArray(".ce-card", track).forEach((card) => {
          const image = card.querySelector(".ce-card-img");

          if (!image) return;

          gsap.fromTo(
            image,
            {
              xPercent: -8,
              scale: 1.15,
            },
            {
              xPercent: 8,
              scale: 1.15,
              ease: "none",

              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });

        /* HEADER ENTRANCE */

        gsap.from(".ce-head > *", {
          y: 35,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",

          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          },
        });

        ScrollTrigger.refresh();

        // Keep the ticker reference for cleanup.
        section._ceRenderParticles = renderParticles;

      } catch (error) {
        console.error("Corporate Events animation error:", error);
      }
    }, section);

    return () => {
      animationFrameActive = false;

      if (section._ceRenderParticles) {
        gsap.ticker.remove(section._ceRenderParticles);
        delete section._ceRenderParticles;
      }

      context.revert();

      if (mouseMoveHandler) {
        pin.removeEventListener("pointermove", mouseMoveHandler);
      }

      if (resizeObserver) {
        resizeObserver.disconnect();
      }

      if (geometry) {
        geometry.dispose();
      }

      if (material) {
        material.dispose();
      }

      if (renderer) {
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div className="ce-wrapper">
      <section className="ce-section" ref={sectionRef}>
        <div className="ce-pin" ref={pinRef}>

          <canvas className="ce-canvas" ref={canvasRef} />

          <div className="ce-vignette" />

          {/* HEADER */}

          <div className="ce-head">
            <div className="ce-heading-content">
              <span className="ce-eyebrow">
                MEETINGS &amp; CELEBRATIONS
              </span>

              <h2 className="ce-title section-heading">
                Corporate Getaways <em>&amp; Events</em>
              </h2>
            </div>

            <p className="ce-sub">
              Versatile venues and professional expertise for every
              kind of corporate gathering.
            </p>
          </div>

          {/* HORIZONTAL CARDS */}

          <div className="ce-viewport">
            <div className="ce-track" ref={trackRef}>

              {/* INTRO PANEL */}

              <article className="ce-intro">
                <img
                  src={introImage}
                  alt="King 11 Resort event and celebration venue"
                />

                <div className="ce-intro-shade" />

                <div className="ce-intro-frame" />

                <div className="ce-intro-body">
                  <h3>
                    Experience the Art of
                    <br />
                    Impeccable Hosting
                  </h3>

                  <p>
                    From large-scale conferences to curated executive
                    retreats, King 11 Resort turns every corporate
                    event into a seamless and impactful experience.
                  </p>

                  <Link to="/gallery" className="ce-intro-link">
                    Enquire Now
                  </Link>
                </div>
              </article>

              {/* EVENT CARDS */}

              {events.map((item, index) => (
                <article className="ce-card" key={item.title}>
                  <img
                    className="ce-card-img"
                    src={item.image}
                    alt={item.title}
                  />

                  <div className="ce-card-shade" />

                  <span className="ce-card-num">
                    {pad(index + 1)}
                  </span>

                  <div className="ce-card-body">
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}

            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default CorporateEvents;

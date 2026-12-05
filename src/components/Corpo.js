import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import * as THREE from "three";
import "./Corpo.css";

gsap.registerPlugin(ScrollTrigger);

/* =========================================
   DATA  (swap images / copy as needed)
========================================= */

const introImage = require("../assets/outdoor_wide/DJI_20260920170213_0594_D.JPG");

const events = [
  {
    title: "Wedding Venue",
    text: "Celebrate love ",
    image: require("../assets/Wedding/hall.jpg"),
  },
  {
    title: "Elegant Dining experience",
    text: "Elegant evenings that celebrate success in style and sophistication.",
    image: require("../assets/Dining/DSC05857.JPG"),
  },
  {
    title: "Great Hospitality",
    text: "Create unforgettable first impressions with dynamic, well-executed launch events.",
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

const pad = (n) => String(n).padStart(2, "0");

/* =========================================
   COMPONENT
========================================= */

const CorporateEvents = () => {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const canvasRef = useRef(null);
  const barRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    const canvas = canvasRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- LENIS (smooth scroll, synced to GSAP) ---------- */
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: !reduce });
    lenis.on("scroll", ScrollTrigger.update);
    const lenisTick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(lenisTick);
    gsap.ticker.lagSmoothing(0);

    /* ---------- THREE (floating gold light particles) ---------- */
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 8;

    const COUNT = 220;
    const pos = new Float32Array(COUNT * 3);
    const size = new Float32Array(COUNT);
    const phase = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = -8 + Math.random() * 24;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 2] = -4 + Math.random() * 7;
      size[i] = 12 + Math.random() * 40;
      phase[i] = Math.random() * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPx: { value: renderer.getPixelRatio() },
      },
      vertexShader: `
        uniform float uTime; uniform float uPx;
        attribute float aSize; attribute float aPhase;
        varying float vA;
        void main() {
          vec3 p = position;
          p.y += sin(uTime * 0.4 + aPhase) * 0.25;
          p.x += cos(uTime * 0.3 + aPhase) * 0.15;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vA = 0.25 + 0.35 * (sin(uTime * 0.8 + aPhase) * 0.5 + 0.5);
          gl_PointSize = aSize * uPx * (6.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying float vA;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d) * vA;
          gl_FragColor = vec4(0.77, 0.63, 0.32, a);
        }`,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const resize = () => {
      const w = pin.clientWidth;
      const h = pin.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(pin);
    resize();

    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    pin.addEventListener("pointermove", onMove);

    const state = { progress: 0 };
    const render = (time) => {
      material.uniforms.uTime.value = reduce ? 0 : time;
      points.position.x = -state.progress * 7;
      camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.04;
      camera.position.y += (mouse.y * 0.4 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    gsap.ticker.add(render);

    /* ---------- GSAP (pinned horizontal scroll) ---------- */
    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - pin.clientWidth);

      const scrollTween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            state.progress = self.progress;
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress})`;
            }
            if (countRef.current) {
              const i = Math.min(
                events.length,
                Math.floor(self.progress * events.length) + 1
              );
              countRef.current.textContent = `${pad(i)} / ${pad(events.length)}`;
            }
          },
        },
      });

      /* image parallax inside each card */
      gsap.utils.toArray(".ce-card").forEach((card) => {
        gsap.fromTo(
          card.querySelector(".ce-card-img"),
          { xPercent: -8, scale: 1.2 },
          {
            xPercent: 8,
            scale: 1.2,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: scrollTween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });

      /* header entrance */
      gsap.from(".ce-head > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 80%" },
      });
    }, section);

    /* ---------- CLEANUP ---------- */
    return () => {
      ctx.revert();
      gsap.ticker.remove(render);
      gsap.ticker.remove(lenisTick);
      pin.removeEventListener("pointermove", onMove);
      ro.disconnect();
      lenis.destroy();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section className="ce-section" ref={sectionRef}>
      <div className="ce-pin" ref={pinRef}>

        {/* THREE CANVAS */}
        <canvas className="ce-canvas" ref={canvasRef} />
        <div className="ce-vignette" />

        {/* HEADER */}
        <div className="ce-head">
          <div>
            <span className="ce-eyebrow">MEETINGS &amp; CELEBRATIONS</span>
            <h2 className="ce-title section-heading">
              Corporate Getaways <em>&amp; Events</em>
            </h2>
          </div>
          <p className="ce-sub">
            Versatile venues and professional expertise for every kind of
            corporate gathering.
          </p>
        </div>

        {/* HORIZONTAL TRACK */}
        <div className="ce-viewport">
          <div className="ce-track" ref={trackRef}>

            {/* INTRO PANEL */}
            <article className="ce-intro">
              <img src={introImage} alt="Banquet and event hosting at King 11 Resort" />
              <div className="ce-intro-shade" />
              <div className="ce-intro-frame" />
              <div className="ce-intro-body">
                <h3>
                  Experience the Art of
                  <br />
                  Impeccable Hosting
                </h3>
                <p>
                  From large-scale conferences to curated executive retreats,
                  King 11 Resort turns every corporate event into a seamless
                  and impactful experience.
                </p>
                <Link to="/gallery" className="ce-intro-link">
                  Enquire now
                </Link>
              </div>
            </article>

            {/* CARDS */}
            {events.map((item, i) => (
              <article className="ce-card" key={item.title}>
                <img className="ce-card-img" src={item.image} alt={item.title} />
                <div className="ce-card-shade" />
                <span className="ce-card-num">{pad(i + 1)}</span>
                <div className="ce-card-body">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}

          </div>
        </div>

        {/* PROGRESS */}
        <div className="ce-progress">
          <div className="ce-bar">
            <span className="ce-bar-fill" ref={barRef} />
          </div>
          <span className="ce-count" ref={countRef}>
            01 / {pad(events.length)}
          </span>
        </div>

      </div>
    </section>
  );
};

export default CorporateEvents;
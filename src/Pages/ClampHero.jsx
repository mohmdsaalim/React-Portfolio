import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import P1 from "../assets/P1.jpeg";
import P2 from "../assets/P2.jpeg";
import P3 from "../assets/P3.jpeg";
import P4 from "../assets/P4.jpeg";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

export default function ClampHero() {
  const sectionRef = useRef(null);
  const headingWrapRef = useRef(null);
  const pinRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ================================
      // PIN TEXT FIRST → THEN DRAW SVG
      // ================================
      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=120%",
          pin: pinRef.current,
          scrub: true,
        },
      }).fromTo(
        ".draw",
        { drawSVG: "0% 0%" },
        { drawSVG: "0% 100%", ease: "none" }
      );

      // ================================
      // IMAGE DEPTH / PARALLAX
      // ================================
      gsap.utils.toArray("[data-speed]").forEach((img) => {
        ScrollTrigger.create({
          trigger: img,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            gsap.to(img, {
              y: -self.progress * 150 * img.dataset.speed,
              ease: "none",
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const images = [P1, P2, P3, P4];
  const speeds = [2.4, 1.8, 2.2, 1.5];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[200vh] bg-white text-black"
    >
      {/* ===============================
          PINNED / STICKY TEXT
      =============================== */}
      <div
        ref={headingWrapRef}
        className="h-screen flex items-center justify-center relative z-50"
      >
        <div ref={pinRef}>
          <h1 className="text-center text-[clamp(2.5rem,8vw,7rem)] font-semibold uppercase tracking-tight leading-none relative z-50 cinematic-font">
  <span className="relative inline-block z-50">
    Vision
    {/* SVG ROUND MARK */}
    <svg
      viewBox="0 0 842 500"
      className="absolute left-[-6%] top-1/2 -translate-y-1/2 w-[112%] pointer-events-none z-50"
    >
      <path
        className="draw"
        d="M336.2,130.05C261.69,118,16.52,122,20.65,244.29c4.17,123,484.3,299.8,734.57,108.37,244-186.65-337.91-311-546.54-268.47"
        fill="none"
        stroke="#9ca3af"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
  <br />
  <span className="text-gray-400 z-50 relative">
    Curiosity fuels creation
  </span>
</h1>
        </div>
      </div>

      {/* ===============================
          IMAGES — AFTER PIN RELEASE
      =============================== */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto px-6 pb-32">
  {images.map((imgSrc, index) => (
    <div key={index} className="overflow-hidden h-[60vh] relative">
      <img
        data-speed={speeds[index]}
        src={imgSrc}
        alt={`Background ${index + 1}`}
        className="w-full h-full object-cover will-change-transform"
        style={{
          filter: "brightness(0.7) contrast(0.9)", // reduces clarity slightly
        }}
      />
    </div>
  ))}
</div>
    </section>
  );
}




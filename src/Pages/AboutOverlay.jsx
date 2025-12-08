import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import P1 from "../assets/P1.jpeg"

gsap.registerPlugin(ScrollTrigger);

const ImageOverlay = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=150%",
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });

    // Image comes up over About
    tl.fromTo(
      imageRef.current,
      { yPercent: 100, scale: 0.9, opacity: 0 },
      { yPercent: 0, scale: 1, opacity: 1, ease: "power4.out" }
    );

    // Hold frame (image stays)
    tl.to({}, { duration: 0.3 });

    // Image fades slightly before leaving
    tl.to(imageRef.current, {
      opacity: 0.6,
      scale: 1.05,
      ease: "none",
    });

    return () => ScrollTrigger.killAll();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen pointer-events-none"
    >
      {/* TRANSPARENT OVERLAY IMAGE */}
      <div className="absolute inset-0 flex items-center justify-center bg-transparent">
        <img
          ref={imageRef}
          src="{P1}" // <-- your PNG with transparent BG
          alt="Overlay"
          className="w-[60vw] max-w-[900px]"
        />
      </div>
    </section>
  );
};

export default ImageOverlay;
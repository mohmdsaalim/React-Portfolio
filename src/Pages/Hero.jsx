import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "../hero.css";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const IMAGES = Array(6).fill(
  "https://assets.codepen.io/756881/dawid-zawila-TN8inGqMH7k-unsplash.jpg"
);

export default function Hero() {
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const smoother = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: 2,
      speed: 3,
      effects: true
    });

    smoother.effects(".hero__image-cont", {
      speed: () => gsap.utils.random(0.55, 0.85, 0.05)
    });

    gsap.to(".anim-swipe", {
      yPercent: 300,
      delay: 0.2,
      duration: 3,
      stagger: {
        from: "random",
        each: 0.1
      },
      ease: "sine.out"
    });

    gsap.to(".hero__image-cont > img", {
      scale: 1.5,
      xPercent: 20,
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "+=3000",
        scrub: true
      }
    });

    return () => {
      smoother.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      <div id="wrapper" ref={wrapperRef}>
        <div id="content" ref={contentRef}>
          <section className="hero">
            <div className="hero__inner constrain">
              {IMAGES.map((src, i) => (
                <div className="hero__image-cont" key={i}>
                  <img src={src} alt="" />
                  <div className="anim-swipe"></div>
                </div>
              ))}
            </div>
          </section>

          <section className="spacer"></section>
        </div>
      </div>

      <img
        className="scroll"
        src="https://img.icons8.com/glyph-neue/128/ffffff/circled-down-2.png"
        alt="scroll"
      />
    </>
  );
}
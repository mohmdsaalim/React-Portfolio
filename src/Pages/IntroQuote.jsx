// // components/IntroQuote.jsx
// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const IntroQuote = () => {
//   const sectionRef = useRef(null);
//   const wrapperRef = useRef(null);
//   const bgRef = useRef(null);

//   useEffect(() => {
//     const section = sectionRef.current;
//     const wrapper = wrapperRef.current;
//     const bg = bgRef.current;

//     const horizontalST = gsap.to(wrapper, {
//       x: () => -(wrapper.scrollWidth - window.innerWidth),
//       ease: "none",
//       scrollTrigger: {
//         trigger: section,
//         start: "top 33%",
//         end: () => `+=${wrapper.scrollWidth}`,
//         pin: true,
//         scrub: true,
//         anticipatePin: 1,
//         onLeave: () => {
//           // hide text after scroll finishes
//           gsap.to(wrapper, { opacity: 0, duration: 0.5 });
//         },
//         onEnterBack: () => {
//           // show text again if scrolling back up
//           gsap.to(wrapper, { opacity: 1, duration: 0.5 });
//         },
//       },
//     });

//     //  BLUR ON SCROLL BACK UP
//     gsap.fromTo(
//       bg,
//       { filter: "blur(0px)" },
//       {
//         filter: "blur(12px)",
//         ease: "none",
//         scrollTrigger: {
//           trigger: section,
//           start: "top top",
//           end: "bottom top",
//           scrub: true,
//         },
//       }
//     );

//     return () => {
//       ScrollTrigger.getAll().forEach((t) => t.kill());
//     };
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="relative h-screen overflow-hidden flex items-center"
//     >
//       {/* BACKGROUND LAYER (BLURS) */}
//       <div ref={bgRef} className="absolute inset-0 -z-10" />

//       {/* QUOTE */}
//       <div ref={wrapperRef} className="whitespace-nowrap px-[10vw]">
//         <h1 className="text-[12vw] font-semibold tracking-tight text-black">
//           SIMPLE • TIMELESS • INTENTIONAL • CALM
//         </h1>
//       </div>
//     </section>
//   );
// };

// export default IntroQuote;



// components/IntroQuote.jsx
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const IntroQuote = () => {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    const bg = bgRef.current;

    gsap.to(wrapper, {
      x: () => -(wrapper.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top 33%",
        end: () => `+=${wrapper.scrollWidth}`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        onLeave: () => {
          gsap.to(wrapper, { opacity: 0, duration: 0.5 });
        },
        onEnterBack: () => {
          gsap.to(wrapper, { opacity: 1, duration: 0.5 });
        },
      },
    });

    gsap.fromTo(
      bg,
      { filter: "blur(0px)" },
      {
        filter: "blur(12px)",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden flex items-center"
    >
      {/* BACKGROUND LAYER (BLURS) */}
      <div ref={bgRef} className="absolute inset-0 -z-10" />

      {/* QUOTE */}
      <div ref={wrapperRef} className="whitespace-nowrap px-[10vw]">
      <h1 className="inline-block text-[14vw] leading-[0.85] font-semibold tracking-tight text-black bg-white px-[1.1vw] py-0">
          SIMPLE • TIMELESS • INTENTIONAL • CALM
        </h1>
      </div>
    </section>
  );
};

export default IntroQuote;
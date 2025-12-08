
// // pages/About.jsx
// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const About = () => {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // select ALL text elements inside About
//       const texts = sectionRef.current.querySelectorAll(
//         "p, h1, h2, h3, span"
//       );

//       gsap.fromTo(
//         texts,
//         { color: "#d1d5db" }, // light grey
//         {
//           color: "#000000",
//           stagger: 0.08,
//           scrollTrigger: {
//             trigger: sectionRef.current,
//             start: "top 75%",
//             end: "bottom 40%",
//             scrub: true,
//           },
//         }
//       );
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="min-h-screen bg-white flex items-center"
//     >
//       <div className="max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16">

//         {/* LEFT — TEXT */}
//         <div className="flex flex-col justify-center">
//           <p className="uppercase tracking-widest text-sm mb-4">
//             About Me
//           </p>

//           <h1 className="text-4xl md:text-5xl font-semibold leading-tight mb-6">
//             I design & build<br />
//             minimal digital<br />
//             experiences.
//           </h1>

//           <p className="leading-relaxed text-lg mb-8">
//             I’m a frontend developer focused on creating clean, timeless
//             interfaces using modern web technologies. My work blends
//             visual simplicity with subtle interactivity, inspired by
//             classic design principles and modern motion.
//           </p>

//           <p className="leading-relaxed text-lg">
//             I enjoy working with React, GSAP, and Framer Motion to craft
//             smooth experiences that feel natural, refined, and
//             intentional.
//           </p>
//         </div>

//         {/* RIGHT — STATS */}
//         <div className="flex flex-col justify-center border-l border-gray-100 pl-12">
//           <div className="mb-10">
//             <h2 className="text-3xl font-semibold">2+</h2>
//             <p className="tracking-wide">
//               Years Experience
//             </p>
//           </div>

//           <div className="mb-10">
//             <h2 className="text-3xl font-semibold">15+</h2>
//             <p className="tracking-wide">
//               Projects Completed
//             </p>
//           </div>

//           <div>
//             <h2 className="text-3xl font-semibold">Minimal</h2>
//             <p className="tracking-wide">
//               Design Philosophy
//             </p>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default About;




// pages/About.jsx
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mainPhoto from "../assets/mainPhoto.jpeg";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* -----------------------------
         TEXT COLOR TRANSITION
      ----------------------------- */
      const texts = sectionRef.current.querySelectorAll(
        "p, h1, h2, h3, span"
      );

      gsap.fromTo(
        texts,
        { color: "#d1d5db" },
        {
          color: "#000000",
          stagger: 0.08,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 40%",
            scrub: true,
          },
        }
      );

      /* -----------------------------
         CINEMATIC IMAGE SPOTLIGHT
      ----------------------------- */
      gsap.fromTo(
        imageRef.current,
        {
          WebkitMaskPosition: "50% 120%",
          WebkitMaskSize: "35% 35%",
        },
        {
          WebkitMaskPosition: "50% 40%",
          WebkitMaskSize: "140% 140%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 20%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16">

        {/* LEFT — TEXT */}
        <div className="flex flex-col justify-center">
          <p className="uppercase tracking-widest text-sm mb-4">
            About Me
          </p>

          <h1 className="text-4xl md:text-5xl font-semibold leading-tight mb-6">
            I design & build<br />
            minimal digital<br />
            experiences.
          </h1>

          <p className="leading-relaxed text-lg mb-8">
            I’m a frontend developer focused on creating clean, timeless
            interfaces using modern web technologies. My work blends
            visual simplicity with subtle interactivity, inspired by
            classic design principles and modern motion.
          </p>

          <p className="leading-relaxed text-lg">
            I enjoy working with React, GSAP, and Framer Motion to craft
            smooth experiences that feel natural, refined, and
            intentional.
          </p>
        </div>

        {/* RIGHT — IMAGE WITH CINEMATIC LIGHT */}
        <div className="relative flex items-center justify-center">
          <div
            ref={imageRef}
            className="w-full h-[480px]"
            style={{
              backgroundImage: `url(${mainPhoto})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              WebkitMaskImage:
                "radial-gradient(circle at center, white 35%, transparent 70%)",
              WebkitMaskRepeat: "no-repeat",
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default About;
// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// export default function AboutCinematic() {
    //   const sectionRef = useRef(null);
    //   const lightRef = useRef(null);
    //   const imageRef = useRef(null);
    //   const textRef = useRef(null);
    
    //   useEffect(() => {
        //     const tl = gsap.timeline({
            //       scrollTrigger: {
                //         trigger: sectionRef.current,
                //         start: "top top",
                //         end: "+=200%",
                //         scrub: true,
                //         pin: true,
                //       },
                //     });
                
                //     // Cinematic light sweep
                //     tl.fromTo(
                    //       lightRef.current,
                    //       { x: "-40%", opacity: 0.2 },
                    //       { x: "40%", opacity: 0.7, ease: "none" }
                    //     );
                    
                    //     // Slight image parallax + contrast
                    //     tl.fromTo(
                        //       imageRef.current,
                        //       { scale: 1.05, filter: "brightness(0.9)" },
                        //       { scale: 1, filter: "brightness(1.05)", ease: "none" },
                        //       0
                        //     );
                        
                        //     // Text reveal
                        //     tl.fromTo(
                            //       textRef.current,
                            //       { opacity: 0, y: 40 },
                            //       { opacity: 1, y: 0 },
                            //       0.2
                            //     );
                            
                            //     return () => ScrollTrigger.killAll();
                            //   }, []);
                            
                            //   return (
                                //     <section
                                //       ref={sectionRef}
                                //       className="relative h-screen bg-neutral-950 text-white overflow-hidden flex items-center justify-center"
                                //     >
                                //       {/* CINEMATIC MOVING LIGHT */}
                                //       <div
                                //         ref={lightRef}
                                //         className="pointer-events-none absolute inset-0"
                                //         style={{
                                    //           background:
                                    //             "radial-gradient(40% 60% at 50% 50%, rgba(255,255,255,0.35), transparent 70%)",
                                    //           mixBlendMode: "screen",
                                    //         }}
                                    //       />
                                    
                                    //       {/* CONTENT */}
                                    //       <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center px-10">
                                    
                                    //         {/* IMAGE */}
                                    //         <div className="relative flex justify-center">
                                    //           <img
                                    //             ref={imageRef}
                                    //             src={mainPhoto}
                                    //             alt="My Portrait"
                                    //             className="h-[70vh] object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
                                    //           />
                                    //         </div>
                                    
                                    //         {/* TEXT */}
                                    //         <div ref={textRef} className="space-y-6">
                                    //           <p className="tracking-[0.3em] text-sm text-gray-400">
                                    //             ABOUT ME
                                    //           </p>
                                    
                                    //           <h2 className="text-4xl md:text-5xl font-light leading-tight">
                                    //             I design & build<br />
                                    //             <span className="font-medium">intentional digital experiences</span>
                                    //           </h2>
                                    
                                    //           <p className="text-gray-400 max-w-md leading-relaxed">
                                    //             A frontend developer focused on cinematic motion, minimal systems,
                                    //             and interaction design that feels calm, deliberate, and human.
                                    //           </p>
                                    //         </div>
                                    //       </div>
                                    //     </section>
                                    //   );
                                    // }
                                    
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import about from "../assets/about.PNG";

gsap.registerPlugin(ScrollTrigger);

export default function AboutCinematic() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=220%",
        scrub: true,
        pin: true,
      },
    });

    // 1️⃣ SPOTLIGHT REVEAL
    tl.fromTo(
      imageRef.current,
      {
        WebkitMaskPosition: "50% 120%",
        WebkitMaskSize: "40% 40%",
      },
      {
        WebkitMaskPosition: "50% 40%",
        WebkitMaskSize: "120% 120%",
        ease: "none",
      }
    )

      // 2️⃣ LEFT CONTENT
      .fromTo(
        leftTextRef.current,
        { opacity: 0, x: -80 },
        { opacity: 1, x: 0, ease: "power3.out" },
        "-=0.3"
      )

      // 3️⃣ RIGHT CONTENT
      .fromTo(
        rightTextRef.current,
        { opacity: 0, x: 80 },
        { opacity: 1, x: 0, ease: "power3.out" },
        "-=0.3"
      );

    return () => ScrollTrigger.killAll();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen bg-black overflow-hidden flex items-center"
    >
      {/* 🔦 MASKED IMAGE */}
      <div
        ref={imageRef}
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${about})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          WebkitMaskImage:
            "radial-gradient(circle at center, white 35%, transparent 70%)",
          WebkitMaskRepeat: "no-repeat",
        }}
      />

      {/* CONTENT GRID */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 px-8 md:px-20">
        
        {/* LEFT */}
        <div ref={leftTextRef} className="text-white">
          <p className="tracking-[0.35em] text-sm text-gray-400 mb-6">
            ABOUT ME
          </p>
          <h2 className="text-4xl md:text-6xl font-light leading-tight">
            Full-Stack <br /> Developer
          </h2>

          <ul className="mt-8 space-y-3 text-gray-300 tracking-wide text-sm">
            <li>React / Redux</li>
            <li>GSAP / Framer Motion</li>
            <li>Go (Golang)</li>
            <li>Modern UI Animations</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div
          ref={rightTextRef}
          className="mt-14 md:mt-0 flex items-center"
        >
          <p className="text-gray-300 leading-relaxed text-lg max-w-md">
            I build immersive, high-performance web experiences using modern
            front-end technologies and scalable backend systems.
            <br /><br />
            My focus is on **motion-driven design**, clean architecture, and
            cinematic user experiences.
          </p>
        </div>
      </div>
    </section>
  );
}
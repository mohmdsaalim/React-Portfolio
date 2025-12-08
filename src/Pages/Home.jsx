// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import Lenis from "@studio-freight/lenis";
// import MainVdo from "../assets/MainVdo.MP4";

// gsap.registerPlugin(ScrollTrigger);

// const Home = () => {
//   const videoRef = useRef(null);
//   const cursorRef = useRef(null); // ADD

//   useEffect(() => {
//     /*  ULTRA SMOOTH SCROLL (LENIS) */
//     const lenis = new Lenis({
//       duration: 1.4,
//       smooth: true,
//       smoothTouch: false,
//       easing: (t) => 1 - Math.pow(1 - t, 4),
//     });

//     function raf(time) {
//       lenis.raf(time);
//       requestAnimationFrame(raf);
//     }
//     requestAnimationFrame(raf);

//     lenis.on("scroll", ScrollTrigger.update);

//     /* 🎥 VIDEO SCROLL CONTROL */
//     const video = videoRef.current;

//     const onLoadedMetadata = () => {
//       gsap.to(video, {
//         currentTime: video.duration,
//         ease: "none",
//         scrollTrigger: {
//           trigger: document.body,
//           start: "top top",
//           end: "+=2000",
//           scrub: true,
//         },
//       });
//     };

//     video.addEventListener("loadedmetadata", onLoadedMetadata);

//     /* 🖱️ CUSTOM CURSOR (BLACK DOT) */
//     const cursor = cursorRef.current;

//     gsap.set(cursor, {
//       xPercent: -50,
//       yPercent: -50,
//     });

//     const moveCursor = (e) => {
//       gsap.to(cursor, {
//         x: e.clientX,
//         y: e.clientY,
//         duration: 0.10,
//         ease: "power3.out",
//       });
//     };

//     window.addEventListener("mousemove", moveCursor);

//     return () => {
//       video.removeEventListener("loadedmetadata", onLoadedMetadata);
//       ScrollTrigger.getAll().forEach((t) => t.kill());
//       window.removeEventListener("mousemove", moveCursor);
//       lenis.destroy();
//     };
//   }, []);

//   return (
//     <div className="relative h-[300vh]">
//       {/* FIXED BACKGROUND VIDEO */}
//       <video
//         ref={videoRef}
//         src={MainVdo}
//         muted
//         playsInline
//         preload="auto"
//         className="fixed top-0 left-0 w-full h-full object-cover -z-10"
//       />

//       {/* 🖤 BLACK DOT CURSOR */}
//       <div
//         ref={cursorRef}
//         className="fixed top-0 left-0 w-3.5 h-3.5 bg-black rounded-full pointer-events-none z-9999"
//       />
//     </div>
//   );
// };

// export default Home;

// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import Lenis from "@studio-freight/lenis";
// import MainVdo from "../assets/MainVdo.MP4";

// gsap.registerPlugin(ScrollTrigger);

// const Home = () => {
//   const videoRef = useRef(null);
//   const cursorRef = useRef(null);

//   useEffect(() => {
//     const lenis = new Lenis({
//       duration: 1.4,
//       smooth: true,
//       smoothTouch: false,
//       easing: (t) => 1 - Math.pow(1 - t, 4),
//     });

//     function raf(time) {
//       lenis.raf(time);
//       requestAnimationFrame(raf);
//     }
//     requestAnimationFrame(raf);

//     lenis.on("scroll", ScrollTrigger.update);

//     const video = videoRef.current;

//     const onLoadedMetadata = () => {
//       gsap.to(video, {
//         currentTime: video.duration,
//         ease: "none",
//         scrollTrigger: {
//           trigger: document.body,
//           start: "top top",
//           end: "+=2000",
//           scrub: true,
//         },
//       });
//     };

//     video.addEventListener("loadedmetadata", onLoadedMetadata);

//     const cursor = cursorRef.current;

//     gsap.set(cursor, {
//       xPercent: -50,
//       yPercent: -50,
//     });

//     const moveCursor = (e) => {
//       gsap.to(cursor, {
//         x: e.clientX,
//         y: e.clientY,
//         duration: 0.1,
//         ease: "power3.out",
//       });
//     };

//     window.addEventListener("mousemove", moveCursor);

//     return () => {
//       video.removeEventListener("loadedmetadata", onLoadedMetadata);
//       ScrollTrigger.getAll().forEach((t) => t.kill());
//       window.removeEventListener("mousemove", moveCursor);
//       lenis.destroy();
//     };
//   }, []);

//   return (
//     <div className="relative h-[300vh]">
//       {/* ✅ FIX: KEEP BOTTOM VISIBLE */}
//       <video
//         ref={videoRef}
//         src={MainVdo}
//         muted
//         playsInline
//         preload="auto"
//         className="fixed top-0 left-0 w-full h-full object-cover object-bottom -z-10"
//       />

//       {/* 🖤 BLACK DOT CURSOR */}
//       <div
//         ref={cursorRef}
//         className="fixed top-0 left-0 w-3.5 h-3.5 bg-black rounded-full pointer-events-none z-[9999]"
//       />
//     </div>
//   );
// };

// export default Home;




import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import MainVdo from "../assets/MainVdo.MP4";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const videoRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      smooth: true,
      smoothTouch: false,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);

    const video = videoRef.current;

    // ✅ RESPONSIVE OBJECT POSITION FIX
    const setVideoPosition = () => {
      if (window.innerHeight >= 900) {
        // Large laptops (15", 16")
        video.style.objectPosition = "center center";
      } else {
        // Smaller screens
        video.style.objectPosition = "center bottom";
      }
    };

    setVideoPosition();
    window.addEventListener("resize", setVideoPosition);

    const onLoadedMetadata = () => {
      gsap.to(video, {
        currentTime: video.duration,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "+=2000",
          scrub: true,
        },
      });
    };

    video.addEventListener("loadedmetadata", onLoadedMetadata);

    const cursor = cursorRef.current;
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    const moveCursor = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("resize", setVideoPosition);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      ScrollTrigger.getAll().forEach((t) => t.kill());
      window.removeEventListener("mousemove", moveCursor);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative h-[300vh]">
      {/* ✅ RESPONSIVE FULLSCREEN VIDEO */}
      <video
        ref={videoRef}
        src={MainVdo}
        muted
        playsInline
        preload="auto"
        className="fixed top-0 left-0 w-full h-full object-cover -z-10"
      />

      {/* 🖤 BLACK DOT CURSOR */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-3.5 h-3.5 bg-black rounded-full pointer-events-none z-[9999]"
      />
    </div>
  );
};

export default Home;
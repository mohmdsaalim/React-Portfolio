// // components/Navbar.js
// import React from 'react';
// import { Link, useLocation } from 'react-router-dom';

// const Navbar = () => {
//   const location = useLocation();

//   const leftItems = [
//     { name: 'Home', path: '/' },
//     { name: 'About', path: 'About' }
//   ];

//   const rightItems = [
//     { name: 'Portfolio', path: '/portfolio' },
//     { name: 'Contact', path: '/contact' }
//   ];

//   const linkClasses = (path) =>
//     `relative px-3 py-2 text-[17px] tracking-[0.2em] transition-all duration-100 ease-in-out group ${
//       location.pathname === path
//         ? "text-gray-900"
//         : "text-gray-700 hover:text-gray-900"
//     }`;

//   const underlineClasses = (path) =>
//     `absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[1px] bg-gray-900 transition-all duration-500 ease-out ${
//       location.pathname === path
//         ? "w-4/5 opacity-100"
//         : "w-0 opacity-0 group-hover:w-4/5 group-hover:opacity-100"
//     }`;

//   return (
//     <nav className="bg-transparent fixed w-full top-0 z-50">
//       <div className="w-full px-4">
//         <div className="flex justify-between items-center h-16 max-w-6xl mx-auto">

//           {/* LEFT */}
//           <div className="flex gap-8">
//             {leftItems.map((item) => (
//               <Link
//                 key={item.name}
//                 to={item.path}
//                 className={linkClasses(item.path)}
//                 style={{
//                   fontFamily: "'Cormorant Garamond', serif",
//                   fontWeight: 900,
//                 }}
//               >
//                 {item.name}
//                 <span className={underlineClasses(item.path)}></span>
//               </Link>
//             ))}
//           </div>

//           {/* RIGHT */}
//           <div className="flex gap-8">
//             {rightItems.map((item) => (
//               <Link
//                 key={item.name}
//                 to={item.path}
//                 className={linkClasses(item.path)}
//                 style={{
//                   fontFamily: "'Cormorant Garamond', serif",
//                   fontWeight: 900,
//                 }}
//               >
//                 {item.name}
//                 <span className={underlineClasses(item.path)}></span>
//               </Link>
//             ))}
//           </div>

//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



import React, { useEffect, useState } from "react";

const Navbar = () => {
  const [active, setActive] = useState("home");

  // Scroll to section
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setActive(id);
  };

  // Detect active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "intro", "about", "projects"];

      for (let sec of sections) {
        const el = document.getElementById(sec);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= 200 && rect.bottom >= 200) {
          setActive(sec);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const leftItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
  ];

  const rightItems = [
    { name: "Portfolio", id: "projects" },
    { name: "Contact", id: "contact" }, // Optional
  ];

  const linkClasses = (id) =>
    `relative px-3 py-2 text-[17px] tracking-[0.2em] transition-all duration-150 group ${
      active === id ? "text-gray-900" : "text-gray-700 hover:text-gray-900"
    }`;

  const underlineClasses = (id) =>
    `absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[1px] bg-gray-900 transition-all duration-500 ${
      active === id
        ? "w-4/5 opacity-100"
        : "w-0 opacity-0 group-hover:w-4/5 group-hover:opacity-100"
    }`;

  return (
    <nav className="bg-transparent fixed w-full top-0 z-50">
      <div className="w-full px-4">
        <div className="flex justify-between items-center h-16 max-w-6xl mx-auto">

          {/* LEFT */}
          <div className="flex gap-8">
            {leftItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className={linkClasses(item.id)}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 900,
                }}
              >
                {item.name}
                <span className={underlineClasses(item.id)} />
              </button>
            ))}
          </div>

          {/* RIGHT */}
          <div className="flex gap-8">
            {rightItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className={linkClasses(item.id)}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 900,
                }}
              >
                {item.name}
                <span className={underlineClasses(item.id)} />
              </button>
            ))}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
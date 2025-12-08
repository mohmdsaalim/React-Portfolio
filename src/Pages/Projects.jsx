import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import P1 from "../assets/P1.jpeg";
import P2 from "../assets/P2.jpeg";
import P3 from "../assets/P3.jpeg";

const projects = [
  {
    id: "01",
    title: "Portfolio Website",
    desc: "A restrained portfolio focused on rhythm, balance, and intent.",
    image: P1,
  },
  {
    id: "02",
    title: "Creative Landing Page",
    desc: "Scroll-based motion language crafted with precision.",
    image: P2,
  },
  {
    id: "03",
    title: "UI / UX Case Study",
    desc: "Systemic design thinking with performance-driven execution.",
    image: P3,
  },
];

export default function Projects() {
  return (
    <section className="bg-white px-6 md:px-24 py-48">
      <div className="max-w-6xl mx-auto space-y-[45vh]">
        {projects.map((project, index) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

/* ---------------- PROJECT ITEM ---------------- */

function ProjectItem({ project }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 30%"],
  });

  // Text color interpolation
  const titleColor = useTransform(
    scrollYProgress,
    [0, 0.4, 1],
    ["#b5b5b5", "#444444", "#000000"]
  );

  const descColor = useTransform(
    scrollYProgress,
    [0, 0.6, 1],
    ["#d4d4d4", "#7a7a7a", "#000000"]
  );

  // Image motion
  const imageY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [0.95, 1.05]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3], [0.6, 1]);

  return (
    <div ref={ref} className="grid md:grid-cols-2 gap-20 items-center">
      {/* IMAGE */}
      <motion.div
        style={{ y: imageY, scale: imageScale, opacity: imageOpacity }}
        className="relative h-[420px] overflow-hidden"
      >
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </motion.div>

      {/* TEXT */}
      <div className="space-y-8">
        <motion.h3
          style={{ color: titleColor }}
          className="text-3xl md:text-4xl tracking-[0.25em]"
        >
          {project.title}
        </motion.h3>

        <motion.p
          style={{ color: descColor }}
          className="max-w-md leading-relaxed"
        >
          {project.desc}
        </motion.p>

        <motion.span
          style={{ color: titleColor }}
          className="inline-block tracking-[0.3em] text-sm cursor-pointer"
        >
          VIEW PROJECT →
        </motion.span>
      </div>
    </div>
  );
}
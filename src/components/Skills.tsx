"use client";

import { motion } from "framer-motion";

const skills = [
  "Next.js",
  "TypeScript",
  "Python",
  "Machine Learning",
  "n8n",
  "AI Automations",
  "React",
  "Tailwind CSS",
  "Convex",
  "OpenAI",
  "Distributed Systems",
  "Scikit-Learn"
];

// We duplicate the skills array a few times so the scrolling loop is completely seamless
const marqueeSkills = [...skills, ...skills, ...skills, ...skills];

export default function Skills() {
  return (
    <section className="w-full overflow-hidden border-y border-zinc-800 bg-zinc-950/50 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 md:px-8">
        <p className="mb-8 text-sm font-medium tracking-widest text-zinc-500 uppercase">
          Technologies & Tools
        </p>

        {/* Marquee Container */}
        <div className="relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            className="flex flex-none items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              duration: 20,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {marqueeSkills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center justify-center whitespace-nowrap rounded-full border border-zinc-800 bg-zinc-900/50 px-6 py-3 text-sm font-medium text-zinc-300 shadow-sm backdrop-blur-sm transition-colors hover:border-cyan-500/50 hover:text-cyan-400 sm:text-base"
              >
                {skill}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
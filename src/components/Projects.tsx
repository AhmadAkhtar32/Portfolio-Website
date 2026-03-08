"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

// Here is where you store your project data. 
const projects = [
  {
    id: 1,
    title: "Itinera - AI Trip Planner",
    description: "An AI-powered trip planning web application featuring user authentication, chatbots, hotel recommendations, and dynamic map routing.",
    tech: ["Next.js", "TypeScript", "Convex", "OpenAI", "Clerk"],
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    id: 2,
    title: "Customer Churn Prediction",
    description: "A machine learning case study predicting customer churn for a telecom company, analyzing user data to improve retention strategies.",
    tech: ["Machine Learning", "Python", "Data Analysis", "Scikit-Learn"],
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    id: 3,
    title: "Byzantine Failure Consensus Tracker",
    description: "A Python GUI application visualizing the Raft consensus algorithm to track distributed system states.",
    tech: ["Python", "GUI", "Distributed Systems", "Algorithms"],
    githubUrl: "#",
    liveUrl: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen py-24 px-4 sm:px-8 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-12 text-3xl font-bold tracking-tight text-white md:text-5xl">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:-translate-y-2 hover:border-zinc-700 hover:bg-zinc-800/50"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <div className="flex gap-3 text-zinc-400">
                    <a href={project.githubUrl} className="hover:text-cyan-400 transition-colors">
                      <Github className="h-5 w-5" />
                    </a>
                    <a href={project.liveUrl} className="hover:text-cyan-400 transition-colors">
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  </div>
                </div>
                <p className="mb-6 text-sm text-zinc-400 leading-relaxed">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
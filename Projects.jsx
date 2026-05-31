import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Code, CloudRain, CheckSquare, Briefcase } from "lucide-react";

const projectsData = [
  {
    title: "Portfolio Website",
    description: "A premium, fully responsive developer portfolio featuring glassmorphic designs, scroll-driven interactive fills, and custom themes.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com",
    demo: "https://demo.com",
    visual: (
      <div className="w-full h-full bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-900 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-zinc-950 to-zinc-950" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute w-40 h-40 border border-white/10 rounded-full flex items-center justify-center"
        >
          <div className="w-28 h-28 border border-white/5 rounded-full" />
        </motion.div>
        <Code className="w-12 h-12 text-white/90 drop-shadow-md z-10" />
      </div>
    ),
  },
  {
    title: "Weather App",
    description: "Dynamic weather forecasting application rendering live climate metrics, interactive geolocation APIs, and beautiful responsive weather backdrops.",
    tech: ["JavaScript", "HTML5", "CSS3", "Weather API"],
    github: "https://github.com",
    demo: "https://demo.com",
    visual: (
      <div className="w-full h-full bg-gradient-to-br from-cyan-500 via-blue-600 to-cyan-800 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
        {/* Animated Clouds/Rain particles */}
        <div className="absolute top-1/4 left-1/4 w-8 h-8 rounded-full bg-white/20 blur-md" />
        <div className="absolute top-1/3 right-1/4 w-12 h-12 rounded-full bg-white/15 blur-lg" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-cyan-950/20 backdrop-blur-sm" />
        <CloudRain className="w-12 h-12 text-white/90 drop-shadow-md z-10 animate-bounce" />
      </div>
    ),
  },
  {
    title: "Task Manager",
    description: "Highly performant workflow planner incorporating secure user sessions, interactive kanban cards, and customized calendar alerts.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com",
    demo: "https://demo.com",
    visual: (
      <div className="w-full h-full bg-gradient-to-br from-rose-500 via-purple-600 to-rose-700 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
        <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0.6))]" />
        <div className="absolute top-4 left-4 right-4 h-12 rounded-lg bg-zinc-950/20 backdrop-blur-md border border-white/10 flex items-center px-4 space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <CheckSquare className="w-12 h-12 text-white/90 drop-shadow-md z-10 mt-6" />
      </div>
    ),
  },
  {
    title: "Future Interns Projects",
    description: "A collective series of visual web apps built during my internship tenure, demonstrating robust APIs, clean dashboards, and scalable schemas.",
    tech: ["React.js", "Express.js", "MySQL", "Git & GitHub"],
    github: "https://github.com",
    demo: "https://demo.com",
    visual: (
      <div className="w-full h-full bg-gradient-to-br from-emerald-500 via-cyan-600 to-emerald-800 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
        <div className="absolute w-44 h-44 bg-cyan-400/20 rounded-full blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <Briefcase className="w-12 h-12 text-white/90 drop-shadow-md z-10" />
      </div>
    ),
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 px-6 dark:bg-zinc-950 bg-slate-50 transition-colors duration-300 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold font-mono tracking-widest text-indigo-500 uppercase"
          >
            My Creations
          </motion.h2>
          
          <motion.h3
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 text-3xl md:text-4xl font-bold tracking-tight dark:text-white text-zinc-900"
          >
            Sample Projects
          </motion.h3>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group flex flex-col rounded-3xl dark:glass-card glass-card-light shadow-md dark:shadow-none border dark:border-zinc-900 border-zinc-200/60 overflow-hidden bg-white dark:bg-zinc-950/20 hover:border-indigo-500/30 dark:hover:border-indigo-500/20 transition-all duration-300"
            >
              {/* Visual Header Mockup */}
              <div className="h-56 overflow-hidden relative border-b dark:border-zinc-900 border-zinc-200/60">
                {project.visual}
              </div>

              {/* Body Content */}
              <div className="p-8 flex flex-col flex-grow justify-between">
                <div>
                  <h4 className="text-2xl font-bold dark:text-white text-zinc-800 font-sans tracking-tight mb-3">
                    {project.title}
                  </h4>
                  
                  <p className="text-sm dark:text-zinc-400 text-zinc-600 leading-relaxed font-sans mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((badge, bIdx) => (
                      <span
                        key={bIdx}
                        className="px-3 py-1 text-xs font-semibold font-mono rounded-lg dark:bg-zinc-900 bg-indigo-50 dark:text-zinc-400 text-indigo-700 border dark:border-zinc-850 border-indigo-100/60"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Actions Links */}
                  <div className="flex items-center gap-4 pt-4 border-t dark:border-zinc-900 border-zinc-200/60">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-semibold dark:text-zinc-300 text-zinc-700 dark:hover:text-white hover:text-indigo-600 transition-colors duration-300 cursor-pointer"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                      Code
                    </a>
                    
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-semibold bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent dark:hover:text-white hover:text-cyan-600 font-bold transition-all duration-300 cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4 text-cyan-500" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

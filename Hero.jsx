import React from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Download } from "lucide-react";

const Hero = () => {
  const handleScroll = (targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleDownloadResume = () => {
    // Generate a temporary action showing resume download initiation
    alert("Resume download started! (Bablu_Santhosh_FullStack_Resume.pdf)");
  };

  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden py-20 px-6 dark:bg-zinc-950 bg-slate-50 transition-colors duration-300"
    >
      {/* Floating Background Glow Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Blob 1 */}
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-indigo-500/15 dark:bg-indigo-500/10 blur-[80px]"
        />

        {/* Blob 2 */}
        <motion.div
          animate={{
            x: [0, -60, 30, 0],
            y: [0, 40, -50, 0],
            scale: [1, 0.9, 1.15, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-cyan-500/15 dark:bg-cyan-500/10 blur-[90px]"
        />

        {/* Blob 3 */}
        <motion.div
          animate={{
            x: [0, 30, -30, 0],
            y: [0, 50, 50, 0],
            scale: [1, 1.1, 0.85, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-purple-500/10 dark:bg-purple-500/5 blur-[80px]"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Soft Greeting Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border dark:border-indigo-500/20 border-indigo-200/50 dark:bg-indigo-500/5 bg-indigo-50/50 backdrop-blur-md mb-6 shadow-sm shadow-indigo-500/5"
        >
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
          </span>
          <span className="text-xs font-semibold font-mono tracking-wider dark:text-indigo-300 text-indigo-700 uppercase">
            Available for Opportunities
          </span>
        </motion.div>

        {/* Big Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight dark:text-white text-zinc-900 font-sans"
        >
          Hi, I'm <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent text-glow-indigo">Bablu Santhosh</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 text-3xl md:text-5xl font-bold tracking-tight bg-gradient-to-r dark:from-zinc-100 dark:to-zinc-400 from-zinc-800 to-zinc-600 bg-clip-text text-transparent font-sans"
        >
          Full Stack Web Developer
        </motion.h2>

        {/* Short Bio Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 max-w-2xl text-base md:text-lg dark:text-zinc-400 text-zinc-600 leading-relaxed font-sans"
        >
          I craft robust, highly interactive web applications that connect scalable backend servers with premium, fluid user interfaces. Specializing in modern JavaScript systems, APIs, and beautiful responsive experiences.
        </motion.p>

        {/* Action Buttons (CTAs) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
        >
          <button
            onClick={() => handleScroll("projects")}
            className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold shadow-lg shadow-indigo-500/25 dark:shadow-indigo-500/10 hover:shadow-indigo-500/40 hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            View Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>

          <button
            onClick={() => handleScroll("contact")}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl border dark:border-zinc-800 border-zinc-200 dark:bg-zinc-900/50 bg-white hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-semibold shadow-sm hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            Contact Me
          </button>

          <button
            onClick={handleDownloadResume}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl border dark:border-indigo-500/30 border-indigo-200/50 dark:bg-indigo-950/20 bg-indigo-50/20 hover:bg-indigo-100/30 dark:hover:bg-indigo-950/40 dark:text-indigo-400 text-indigo-700 font-semibold hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Resume
          </button>
        </motion.div>

        {/* Social Icons Link Panel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-14 flex items-center gap-6"
        >
          {[
            {
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              ),
              href: "https://github.com/bablusanthosh77",
              label: "GitHub",
              color: "hover:text-zinc-900 dark:hover:text-white dark:hover:border-zinc-700 hover:border-zinc-300",
            },
            {
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              ),
              href: "https://www.linkedin.com/in/bablu-santhosh-dasari-764b613a6/",
              label: "LinkedIn",
              color: "hover:text-blue-600 dark:hover:text-blue-400 dark:hover:border-blue-500/30 hover:border-blue-200",
            },
            {
              icon: <Mail className="w-5 h-5" />,
              href: "mailto:bablusanthosh77@gmail.com",
              label: "Email",
              color: "hover:text-rose-500 dark:hover:text-rose-400 dark:hover:border-rose-500/30 hover:border-rose-200",
            },
          ].map((social, idx) => (
            <motion.a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4 }}
              className={`p-3.5 rounded-xl border dark:border-zinc-800/80 border-zinc-200/80 dark:bg-zinc-900/40 bg-white/40 backdrop-blur-md text-zinc-500 dark:text-zinc-400 shadow-sm transition-all duration-300 ${social.color}`}
              aria-label={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

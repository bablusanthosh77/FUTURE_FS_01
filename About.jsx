import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Target, Heart, Award } from "lucide-react";

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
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
            My Biography
          </motion.h2>
          
          <motion.h3
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 text-3xl md:text-4xl font-bold tracking-tight dark:text-white text-zinc-900"
          >
            About Me
          </motion.h3>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Card Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Main Professional Bio Card */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 flex flex-col justify-between p-8 rounded-3xl dark:glass-card glass-card-light shadow-md dark:shadow-none relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors duration-500" />
            
            <div>
              <div className="inline-flex p-3 rounded-2xl dark:bg-zinc-900 bg-indigo-50 dark:text-indigo-400 text-indigo-600 mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="text-2xl font-bold dark:text-white text-zinc-800 mb-4 font-sans">
                Scalable Solutions & Premium Interfaces
              </h4>
              <p className="dark:text-zinc-400 text-zinc-600 leading-relaxed mb-6 font-sans">
                Hello! I'm Bablu Santhosh, a passionate Full Stack Developer specializing in building high-fidelity web architectures. With a solid grasp of modern database schemas and frontend animation theories, I bridge the divide between scalable core backend APIs and rich intuitive visual designs.
              </p>
              <p className="dark:text-zinc-400 text-zinc-600 leading-relaxed font-sans">
                My coding principles center around writing robust, cleanly-refactored reusable structures, optimizing query loads, and creating smooth user transitions that capture attention. I love converting complicated technical problems into interactive, clean experiences.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t dark:border-zinc-800/80 border-zinc-200/80 flex items-center gap-6">
              <div>
                <span className="block text-2xl font-extrabold bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
                  12+
                </span>
                <span className="text-xs font-medium dark:text-zinc-400 text-zinc-500">
                  Completed Projects
                </span>
              </div>
              <div className="w-[1px] h-8 bg-zinc-850" />
              <div>
                <span className="block text-2xl font-extrabold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
                  100%
                </span>
                <span className="text-xs font-medium dark:text-zinc-400 text-zinc-500">
                  Commitment to Quality
                </span>
              </div>
            </div>
          </motion.div>

          {/* Sidebar Highlight Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Education Card */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl dark:glass-card glass-card-light shadow-sm dark:shadow-none flex items-start space-x-4 group"
            >
              <div className="p-3 rounded-xl dark:bg-zinc-900 bg-indigo-50 dark:text-cyan-400 text-cyan-600 group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-lg font-bold dark:text-white text-zinc-800 mb-1">
                  Education details
                </h4>
                <p className="text-sm dark:text-zinc-300 text-zinc-700 font-semibold mb-1">
                  Bachelor of Technology in Computer Science
                </p>
                <p className="text-xs dark:text-zinc-500 text-zinc-500 font-mono">
                  Prasad V Potluri Institute of Technology • 2024 - 2028
                </p>
                <p className="text-xs dark:text-zinc-400 text-zinc-600 mt-2 leading-relaxed">
                  Focusing heavily on data structures, database designs, systems engineering, and advanced web technologies.
                </p>
              </div>
            </motion.div>

            {/* Interests Card */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl dark:glass-card glass-card-light shadow-sm dark:shadow-none flex items-start space-x-4 group"
            >
              <div className="p-3 rounded-xl dark:bg-zinc-900 bg-indigo-50 dark:text-rose-400 text-rose-600 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-lg font-bold dark:text-white text-zinc-800 mb-1">
                  Full Stack Interests
                </h4>
                <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                  Deeply passionate about designing performant RESTful APIs, securing backend routing, optimizing schema lookups in Mongo/MySQL, and crafting fluid frontend animations using Tailwind CSS and Framer Motion.
                </p>
              </div>
            </motion.div>

            {/* Goals Card */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl dark:glass-card glass-card-light shadow-sm dark:shadow-none flex items-start space-x-4 group"
            >
              <div className="p-3 rounded-xl dark:bg-zinc-900 bg-indigo-50 dark:text-purple-400 text-purple-600 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-lg font-bold dark:text-white text-zinc-800 mb-1">
                  Career Goals
                </h4>
                <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                  Aspiring to evolve into a Lead Full Stack Architect, designing modular microservices and modern high-concurrency architectures that solve critical user struggles and maximize developer velocity.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

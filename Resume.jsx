import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Download, Calendar } from "lucide-react";

const experienceData = [
  {
    role: "Full Stack Web Developer Intern",
    company: "Future Interns",
    duration: "2025 (3 Months)",
    description: "Designed responsive dashboard components, optimized RESTful API calls for database interaction, and structured clean version-controlled workflows.",
  },
  {
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    duration: "2024 - Present",
    description: "Built tailored digital platforms for small business clients, created custom content layouts, integrated stripe systems, and boosted SEO scores by 40%.",
  },
];

const educationData = [
  {
    degree: "Bachelor of Technology in Computer Science",
    school: "Prasad V Potluri Institute of Technology",
    duration: "2024 - 2028",
    description: "Pioneering deep courses in software engineering, database normalization, system infrastructure, and data visualization tools.",
  },
];

const certificationsData = [
  {
    title: "Meta Full Stack Developer Certificate",
    issuer: "Coursera / Meta",
    date: "2025",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2025",
  },
];

const Resume = () => {
  const handleDownload = () => {
    alert("Resume download started! (Bablu_Santhosh_FullStack_Resume.pdf)");
  };

  return (
    <section
      id="resume"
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
            className="text-xs font-semibold font-mono tracking-widest text-purple-500 uppercase"
          >
            My Qualifications
          </motion.h2>
          
          <motion.h3
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 text-3xl md:text-4xl font-bold tracking-tight dark:text-white text-zinc-900"
          >
            Career Timeline
          </motion.h3>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Column 1: Experience */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2.5 rounded-xl dark:bg-zinc-900 bg-indigo-50 dark:text-indigo-400 text-indigo-600 border dark:border-zinc-800 border-indigo-100">
                <Briefcase className="w-5 h-5" />
              </div>
              <h4 className="text-2xl font-bold dark:text-white text-zinc-800 font-sans">
                Professional Experience
              </h4>
            </div>

            <div className="relative pl-6 border-l-2 dark:border-zinc-900 border-zinc-200 space-y-8">
              {experienceData.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Glowing Timeline Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full dark:bg-zinc-950 bg-white border-2 border-indigo-500 group-hover:bg-indigo-400 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping group-hover:bg-indigo-300" />
                  </div>

                  <div className="p-6 rounded-2xl dark:glass-card glass-card-light shadow-sm dark:shadow-none border dark:border-zinc-900 border-zinc-200/60 bg-white dark:bg-zinc-950/10 hover:border-indigo-500/20 transition-all duration-300">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold font-mono dark:text-indigo-400 text-indigo-600 mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.duration}
                    </span>
                    <h5 className="text-lg font-bold dark:text-white text-zinc-850">
                      {exp.role}
                    </h5>
                    <p className="text-sm font-semibold dark:text-zinc-400 text-zinc-600 mb-3">
                      {exp.company}
                    </p>
                    <p className="text-xs dark:text-zinc-500 text-zinc-500 leading-relaxed font-sans">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column 2: Education & Certifications */}
          <div className="space-y-12">
            {/* Education Sub-section */}
            <div className="space-y-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 rounded-xl dark:bg-zinc-900 bg-indigo-50 dark:text-cyan-400 text-cyan-600 border dark:border-zinc-800 border-indigo-100">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h4 className="text-2xl font-bold dark:text-white text-zinc-800 font-sans">
                  Education Details
                </h4>
              </div>

              <div className="relative pl-6 border-l-2 dark:border-zinc-900 border-zinc-200 space-y-8">
                {educationData.map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="relative group"
                  >
                    {/* Glowing Timeline Dot */}
                    <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full dark:bg-zinc-950 bg-white border-2 border-cyan-500 group-hover:bg-cyan-400 transition-colors duration-300 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    </div>

                    <div className="p-6 rounded-2xl dark:glass-card glass-card-light shadow-sm dark:shadow-none border dark:border-zinc-900 border-zinc-200/60 bg-white dark:bg-zinc-950/10 hover:border-cyan-500/20 transition-all duration-300">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold font-mono dark:text-cyan-400 text-cyan-600 mb-2">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.duration}
                      </span>
                      <h5 className="text-lg font-bold dark:text-white text-zinc-850">
                        {edu.degree}
                      </h5>
                      <p className="text-sm font-semibold dark:text-zinc-400 text-zinc-600 mb-3">
                        {edu.school}
                      </p>
                      <p className="text-xs dark:text-zinc-500 text-zinc-500 leading-relaxed font-sans">
                        {edu.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications Sub-section */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 rounded-xl dark:bg-zinc-900 bg-indigo-50 dark:text-purple-400 text-purple-600 border dark:border-zinc-800 border-indigo-100">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="text-2xl font-bold dark:text-white text-zinc-800 font-sans">
                  Certifications
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certificationsData.map((cert, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ y: -3 }}
                    className="p-5 rounded-2xl dark:glass-card glass-card-light shadow-sm dark:shadow-none border dark:border-zinc-900 border-zinc-200/60 bg-white dark:bg-zinc-950/5 hover:border-purple-500/20 transition-all duration-300"
                  >
                    <span className="text-[10px] font-mono font-bold dark:text-purple-400 text-purple-600 bg-purple-500/5 px-2 py-0.5 rounded border border-purple-500/10">
                      {cert.date}
                    </span>
                    <h5 className="text-sm font-bold dark:text-white text-zinc-800 mt-2 line-clamp-2">
                      {cert.title}
                    </h5>
                    <p className="text-xs dark:text-zinc-400 text-zinc-500 font-medium mt-1">
                      {cert.issuer}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Central Download Resume CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <button
            onClick={handleDownload}
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/35 hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300" />
            Download Full Resume
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;

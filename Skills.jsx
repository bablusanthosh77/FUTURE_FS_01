import React from "react";
import { motion } from "framer-motion";
import { Layout, Server, Database, Terminal, Cpu } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Layout className="w-5 h-5 text-indigo-400" />,
    color: "from-indigo-500/10 to-indigo-500/5",
    border: "group-hover:border-indigo-500/30",
    skills: [
      { name: "React.js", level: 90 },
      { name: "JavaScript (ES6+)", level: 85 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML5 & CSS3", level: 95 },
    ],
  },
  {
    title: "Backend Development",
    icon: <Server className="w-5 h-5 text-cyan-400" />,
    color: "from-cyan-500/10 to-cyan-500/5",
    border: "group-hover:border-cyan-500/30",
    skills: [
      { name: "Node.js", level: 82 },
      { name: "Express.js", level: 85 },
      { name: "RESTful APIs", level: 88 },
    ],
  },
  {
    title: "Databases & Schemas",
    icon: <Database className="w-5 h-5 text-purple-400" />,
    color: "from-purple-500/10 to-purple-500/5",
    border: "group-hover:border-purple-500/30",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 85 },
      { name: "Query Optimization", level: 78 },
    ],
  },
  {
    title: "Tools & Deployments",
    icon: <Terminal className="w-5 h-5 text-rose-400" />,
    color: "from-rose-500/10 to-rose-500/5",
    border: "group-hover:border-rose-500/30",
    skills: [
      { name: "Git & GitHub", level: 88 },
      { name: "VS Code", level: 92 },
      { name: "Postman", level: 85 },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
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
            className="text-xs font-semibold font-mono tracking-widest text-cyan-500 uppercase"
          >
            My Capabilities
          </motion.h2>
          
          <motion.h3
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 text-3xl md:text-4xl font-bold tracking-tight dark:text-white text-zinc-900"
          >
            Technical Skills
          </motion.h3>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              whileHover={{ y: -4 }}
              className={`group p-8 rounded-3xl dark:glass-card glass-card-light shadow-md dark:shadow-none border dark:border-zinc-900 border-zinc-200/60 bg-gradient-to-br ${category.color} transition-all duration-300`}
            >
              {/* Category Title */}
              <div className="flex items-center space-x-3 mb-8">
                <div className="p-3 rounded-2xl dark:bg-zinc-950 bg-white shadow-sm dark:shadow-none border dark:border-zinc-900 border-zinc-100">
                  {category.icon}
                </div>
                <h4 className="text-xl font-bold dark:text-white text-zinc-800 font-sans">
                  {category.title}
                </h4>
              </div>

              {/* Progress Bars */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-semibold font-mono">
                      <span className="dark:text-zinc-300 text-zinc-700">{skill.name}</span>
                      <span className="dark:text-zinc-500 text-zinc-500">{skill.level}%</span>
                    </div>

                    <div className="h-2 w-full dark:bg-zinc-900 bg-zinc-200/80 rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: "0%" }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: skillIdx * 0.05 }}
                        className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Badges at bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl dark:bg-zinc-900 bg-zinc-100 border dark:border-zinc-800 border-zinc-200/50">
            <Cpu className="w-4 h-4 text-purple-400 animate-spin" />
            <span className="text-xs font-semibold dark:text-zinc-400 text-zinc-600">
              Continuously exploring new tools and architectures daily.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

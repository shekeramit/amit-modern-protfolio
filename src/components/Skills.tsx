import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import {
  Code,
  Server,
  Database,
  Wrench,
  Palette,
  Cpu,
  GitBranch,
  Cloud,
  Terminal,
  Layers,
  Zap,
} from "lucide-react";

const Skills = () => {
  const skillIcons: Record<string, React.ReactNode> = {
    React: <Palette className="w-5 h-5" />,
    JavaScript: <Code className="w-5 h-5" />,
    TypeScript: <Terminal className="w-5 h-5" />,
    "Tailwind CSS": <Layers className="w-5 h-5" />,
    Redux: <Cpu className="w-5 h-5" />,
    "HTML/CSS": <Code className="w-5 h-5" />,
    "Node.js": <Server className="w-5 h-5" />,
    "Express.js": <Zap className="w-5 h-5" />,
    "REST APIs": <Cloud className="w-5 h-5" />,
    MongoDB: <Database className="w-5 h-5" />,
    MySQL: <Database className="w-5 h-5" />,
    Git: <GitBranch className="w-5 h-5" />,
    Docker: <Wrench className="w-5 h-5" />,
    "VS Code": <Terminal className="w-5 h-5" />,
    Postman: <Cloud className="w-5 h-5" />,
  };

  const categories = [
    {
      title: "Frontend",
      icon: <Palette className="w-6 h-6" />,
      skills: portfolioData.skills.frontend,
      gradient: "from-purple-500 via-pink-500 to-rose-500",
      color: "bg-gradient-to-r from-purple-500 to-pink-500",
    },
    {
      title: "Backend",
      icon: <Server className="w-6 h-6" />,
      skills: portfolioData.skills.backend,
      gradient: "from-cyan-500 via-blue-500 to-indigo-500",
      color: "bg-gradient-to-r from-cyan-500 to-blue-500",
    },
    {
      title: "Database",
      icon: <Database className="w-6 h-6" />,
      skills: portfolioData.skills.database,
      gradient: "from-emerald-500 via-green-500 to-lime-500",
      color: "bg-gradient-to-r from-emerald-500 to-green-500",
    },
    {
      title: "Tools",
      icon: <Wrench className="w-6 h-6" />,
      skills: portfolioData.skills.tools,
      gradient: "from-orange-500 via-red-500 to-pink-500",
      color: "bg-gradient-to-r from-orange-500 to-red-500",
    },
  ];

  const allSkills = categories.flatMap((cat) => cat.skills);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/30 to-transparent dark:via-gray-900/20"></div>
      <div className="blob w-96 h-96 bg-purple-500/10 top-1/4 -right-32"></div>
      <div className="blob blob-reverse w-96 h-96 bg-cyan-500/10 bottom-1/4 -left-32"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 mb-6">
            <span className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
              TECH STACK
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gray-900 dark:text-white">Skills & </span>
            <span className="gradient-text">Expertise</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A comprehensive set of technical skills that I've acquired through hands‑on projects and professional experience.
          </p>
        </motion.div>

        {/* Skill categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {categories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIdx * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass rounded-3xl p-8 border border-gray-200 dark:border-gray-800 shadow-xl hover:shadow-2xl transition-all"
            >
              <div className="flex items-center mb-8">
                <div className={`p-3 rounded-xl ${category.color} text-white`}>
                  {category.icon}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white ml-4">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, idx) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300">
                          {skillIcons[skill.name] || <Code className="w-4 h-4" />}
                        </div>
                        <span className="font-semibold text-gray-800 dark:text-gray-200">
                          {skill.name}
                        </span>
                      </div>
                      <span className="font-bold text-gray-700 dark:text-gray-300">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2.5 bg-gray-300 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: idx * 0.05, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${category.gradient}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech tag cloud */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Tech <span className="gradient-text">Tag Cloud</span>
          </h3>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
            Technologies I work with regularly.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {allSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className={`px-6 py-3 rounded-full glass border border-gray-300 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all cursor-default flex items-center gap-2`}
              >
                {skillIcons[skill.name] && (
                  <div className="text-gray-700 dark:text-gray-300">
                    {skillIcons[skill.name]}
                  </div>
                )}
                <span className="font-semibold text-gray-800 dark:text-gray-200">
                  {skill.name}
                </span>
                <span className="text-xs font-bold px-2 py-1 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                  {skill.level}%
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Proficiency levels legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 border border-gray-200 dark:border-gray-800 max-w-2xl mx-auto"
        >
          <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Proficiency Levels
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { level: "Expert", range: "90‑100%", color: "from-emerald-500 to-green-500" },
              { level: "Advanced", range: "75‑89%", color: "from-cyan-500 to-blue-500" },
              { level: "Intermediate", range: "60‑74%", color: "from-purple-500 to-pink-500" },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className={`h-3 rounded-full bg-gradient-to-r ${item.color} mb-3`}></div>
                <div className="font-bold text-gray-900 dark:text-white">{item.level}</div>
                <div className="text-gray-600 dark:text-gray-400 text-sm">{item.range}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
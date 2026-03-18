import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { Calendar, MapPin, Award, ChevronRight, Building } from "lucide-react";

const Experience = () => {
  const experiences = portfolioData.experiences;

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/30 to-transparent dark:via-gray-900/20"></div>
      <div className="blob w-96 h-96 bg-purple-500/10 -top-32 left-1/3"></div>
      <div className="blob blob-reverse w-96 h-96 bg-cyan-500/10 -bottom-32 right-1/3"></div>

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
              CAREER JOURNEY
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gray-900 dark:text-white">Work </span>
            <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A journey through my professional career, highlighting key roles and accomplishments.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 hidden lg:block"></div>

          {/* Timeline items */}
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col lg:flex-row items-center ${
                  index % 2 === 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 border-4 border-white dark:border-gray-900 shadow-2xl flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4 text-white" />
                  </motion.div>
                </div>

                {/* Content card */}
                <div
                  className={`w-full lg:w-5/12 ${
                    index % 2 === 0 ? "lg:pr-16" : "lg:pl-16"
                  }`}
                >
                  <motion.div
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="glass rounded-3xl p-8 border border-gray-200 dark:border-gray-800 shadow-2xl hover:shadow-3xl transition-all relative overflow-hidden"
                  >
                    {/* Glow effect */}
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl"></div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                      <div className="flex items-center gap-4 mb-4 sm:mb-0">
                        <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                          <Building className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                            {exp.company}
                          </h3>
                          <div className="flex items-center text-gray-600 dark:text-gray-400 mt-1">
                            <Calendar size={16} className="mr-2" />
                            <span className="text-sm">{exp.duration}</span>
                          </div>
                        </div>
                      </div>
                      <span className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full text-sm shadow-lg">
                        {exp.role}
                      </span>
                    </div>

                    <div className="flex items-center text-gray-600 dark:text-gray-400 mb-6">
                      <MapPin size={18} className="mr-2" />
                      <span>Noida, India</span>
                    </div>

                    <ul className="space-y-4 mb-8">
                      {exp.achievements.map((ach, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                          className="flex items-start"
                        >
                          <div className="p-1 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 mr-4 mt-1">
                            <Award size={14} className="text-white" />
                          </div>
                          <span className="text-gray-700 dark:text-gray-300">
                            {ach}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-3">
                      {index === 0 && (
                        <>
                          <span className="px-3 py-1.5 bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-medium border border-cyan-500/30">
                            React
                          </span>
                          <span className="px-3 py-1.5 bg-gradient-to-r from-purple-500/20 to-purple-500/10 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                            Node.js
                          </span>
                          <span className="px-3 py-1.5 bg-gradient-to-r from-pink-500/20 to-pink-500/10 text-pink-700 dark:text-pink-300 rounded-full text-sm font-medium border border-pink-500/30">
                            MongoDB
                          </span>
                        </>
                      )}
                      {index === 1 && (
                        <>
                          <span className="px-3 py-1.5 bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-medium border border-cyan-500/30">
                            REST APIs
                          </span>
                          <span className="px-3 py-1.5 bg-gradient-to-r from-purple-500/20 to-purple-500/10 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                            Express.js
                          </span>
                          <span className="px-3 py-1.5 bg-gradient-to-r from-pink-500/20 to-pink-500/10 text-pink-700 dark:text-pink-300 rounded-full text-sm font-medium border border-pink-500/30">
                            MySQL
                          </span>
                        </>
                      )}
                      {index === 2 && (
                        <>
                          <span className="px-3 py-1.5 bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-medium border border-cyan-500/30">
                            Frontend
                          </span>
                          <span className="px-3 py-1.5 bg-gradient-to-r from-purple-500/20 to-purple-500/10 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                            Testing
                          </span>
                        </>
                      )}
                      {index === 3 && (
                        <>
                          <span className="px-3 py-1.5 bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-medium border border-cyan-500/30">
                            React
                          </span>
                          <span className="px-3 py-1.5 bg-gradient-to-r from-purple-500/20 to-purple-500/10 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                            Express
                          </span>
                          <span className="px-3 py-1.5 bg-gradient-to-r from-pink-500/20 to-pink-500/10 text-pink-700 dark:text-pink-300 rounded-full text-sm font-medium border border-pink-500/30">
                            Payment Gateways
                          </span>
                        </>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Date on opposite side for desktop */}
                <div className="hidden lg:block lg:w-5/12 text-center">
                  <div
                    className={`text-2xl font-bold bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent ${
                      index % 2 === 0 ? "lg:text-left" : "lg:text-right"
                    }`}
                  >
                    {exp.duration}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Career highlights */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 glass rounded-3xl p-10 border border-gray-200 dark:border-gray-800"
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Career <span className="gradient-text">Highlights</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Rapid Growth",
                desc: "Promoted from Intern to Software Developer within 1 year.",
                icon: "🚀",
              },
              {
                title: "Diverse Tech Stack",
                desc: "Proficient across frontend, backend, and database technologies.",
                icon: "🧩",
              },
              {
                title: "Project Impact",
                desc: "Delivered multiple production‑ready applications used by real users.",
                icon: "⭐",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { Code2, Globe, Users, Zap, Target, Rocket } from "lucide-react";

const About = () => {
  const strengths = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and well‑documented code.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Full‑Stack Development",
      description: "End‑to‑end development from UI to database.",
      gradient: "from-cyan-500 to-blue-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Collaboration",
      description: "Experience working in agile, cross‑functional teams.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Fast Learner",
      description: "Quickly adapt to new technologies and frameworks.",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Problem Solving",
      description: "Analytical approach to tackle complex challenges.",
      gradient: "from-violet-500 to-purple-500",
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "CSS Expertise",
      description: "Crafting responsive and visually appealing user interfaces.",
      gradient: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/50 to-transparent dark:via-gray-900/20"></div>
      <div className="blob w-96 h-96 bg-cyan-500/10 -top-32 -left-32"></div>
      <div className="blob blob-reverse w-96 h-96 bg-purple-500/10 -bottom-32 -right-32"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 mb-6">
            <span className="text-sm font-medium text-purple-700 dark:text-cyan-300">
              ABOUT ME
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gray-900 dark:text-white">Crafting </span>
            <span className="gradient-text">Digital Experiences</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A passionate software developer focused on building modern, high‑performance web applications that deliver exceptional user experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h3 className="text-4xl font-bold text-gray-900 dark:text-white">
              Hello! I'm{" "}
              <span className="gradient-text">{portfolioData.personal.name.split(" ")[0]}</span>
            </h3>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              {portfolioData.personal.summary}
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              I specialize in the <span className="font-semibold text-purple-600 dark:text-cyan-400">MERN stack</span> (MongoDB, Express, React, Node.js) and have hands‑on experience building scalable applications, RESTful APIs, and responsive user interfaces. I enjoy solving complex problems and turning ideas into functional, elegant software.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Currently, I'm working as a{" "}
              <span className="font-semibold gradient-text">Software Developer</span> at{" "}
              <span className="font-semibold text-purple-600 dark:text-cyan-400">
                Suvyavastha Technologies Pvt Ltd
              </span>
              , where I contribute to building enterprise‑grade web solutions.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { label: "Projects Completed", value: "5+", color: "from-purple-500 to-pink-500" },
              { label: "Years Experience", value: "1.5+", color: "from-cyan-500 to-blue-500" },
              { label: "Technologies", value: "10+", color: "from-green-500 to-emerald-500" },
              { label: "Happy Clients", value: "1", color: "from-orange-500 to-red-500" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="glass rounded-2xl p-6 text-center border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-xl transition-all"
              >
                <div className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-700 dark:text-gray-300 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Strengths */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            My <span className="gradient-text">Strengths</span>
          </h3>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Key attributes that define my approach to software development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {strengths.map((strength, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -15, scale: 1.03 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-2xl blur opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
              <div className="relative glass rounded-2xl p-8 border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-2xl transition-all h-full">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${strength.gradient} mb-6`}>
                  <div className="text-white">{strength.icon}</div>
                </div>
                <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {strength.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  {strength.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
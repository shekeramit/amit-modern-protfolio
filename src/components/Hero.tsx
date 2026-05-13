import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, Mail, ChevronDown, Sparkles, MapPin } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import profile from "../assets/profile.png";

const Hero = () => {
  const [text, setText] = useState("");
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [delta, setDelta] = useState(150);

  const roles = [
    "Software Developer",
    "MERN Stack Engineer",
    "Problem Solver",
    "CSS Expert",
  ];

  useEffect(() => {
    const tick = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];
      const updatedText = isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1);

      setText(updatedText);

      if (!isDeleting && updatedText === fullText) {
        setIsDeleting(true);
        setDelta(1000);
      } else if (isDeleting && updatedText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setDelta(150);
      } else {
        setDelta(isDeleting ? 50 : 150);
      }
    };

    const ticker = setTimeout(tick, delta);
    return () => clearTimeout(ticker);
  }, [text, isDeleting, delta, loopNum, roles]);

  const scrollToSection = (section: string) => {
    const element = document.querySelector(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-16"
    >
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="blob w-96 h-96 bg-purple-500/20 top-10 left-10"></div>
        <div className="blob blob-reverse w-96 h-96 bg-cyan-500/20 bottom-10 right-10"></div>
        <div className="blob w-96 h-96 bg-pink-500/20 top-1/2 left-1/3"></div>
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMTEuNSAxMS41aDM3djM3aC0zN3oiIHN0cm9rZT0icmdiYSgxNTMsIDE1MywgMTUzLCAwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L2c+PC9zdmc+')] opacity-20 dark:opacity-10"></div>

      <div className="container mx-auto pb-8 sm:py-0 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-6">
                <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                  Software Developer
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
                <span className="block text-gray-900 dark:text-white">
                  {portfolioData.personal.name.split(" ")[0]}
                </span>
                <span className="gradient-text">
                  {portfolioData.personal.name.split(" ")[1]}
                </span>
              </h1>
              <div className="h-16 mb-6 flex items-center justify-center lg:justify-start">
                <span className="text-3xl md:text-4xl font-semibold text-gray-700 dark:text-gray-300">
                  I'm a{" "}
                  <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 bg-clip-text text-transparent">
                    {text}
                    <span className="animate-pulse">|</span>
                  </span>
                </span>
              </div>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
                {portfolioData.personal.summary}
              </p>
            </motion.div>

            {/* Location & Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mb-10"
            >
              <div className="flex items-center text-gray-700 dark:text-gray-300">
                <MapPin className="w-5 h-5 mr-2 text-purple-600 dark:text-cyan-400" />
                <span>{portfolioData.personal.location}</span>
              </div>
              <div className="flex items-center text-gray-700 dark:text-gray-300">
                <Mail className="w-5 h-5 mr-2 text-purple-600 dark:text-cyan-400" />
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="hover:text-purple-600 dark:hover:text-cyan-400 transition-colors"
                >
                  {portfolioData.personal.email}
                </a>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("#contact")}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
              >
                <span className="relative z-10">Hire Me</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
              <motion.a
                href={portfolioData.personal.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 glass border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right column: Profile image / 3D card */}
          <motion.div
            initial={{ opacity: 0, x: 80, rotateY: 20 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-96 md:h-96">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              {/* Profile image container */}
              <motion.div
                whileHover={{ y: -10, rotateZ: 5 }}
                className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl"
              >
                <img
                  src={profile}
                  alt="Amit Kumar"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent"></div>
              </motion.div>
              {/* Floating elements */}
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -top-4 -right-4 p-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg"
              >
                <Sparkles className="w-6 h-6 text-white" />
              </motion.div>
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, delay: 0.2 }}
                className="absolute -bottom-4 -left-4 p-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 shadow-lg"
              >
                <Download className="w-6 h-6 text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            onClick={() => scrollToSection("#about")}
            className="cursor-pointer p-2 rounded-full glass border border-gray-300 dark:border-gray-700"
          >
            <ChevronDown className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
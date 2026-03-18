import { motion } from "framer-motion";
import { Heart, Code, ArrowUp } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 py-12 relative">
      {/* Back to top button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl"
        aria-label="Back to top"
      >
        <ArrowUp size={24} className="text-white" />
      </motion.button>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand column */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              {portfolioData.personal.name}
            </h3>
            <p className="text-gray-400 mb-6">
              Software Developer specializing in building modern, high‑performance web applications.
            </p>
            <div className="flex space-x-4">
              {Object.entries(portfolioData.socialLinks).map(([platform, url]) => (
                <motion.a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  className="text-gray-400 hover:text-white"
                  aria-label={platform}
                >
                  {platform.charAt(0).toUpperCase() + platform.slice(1)}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.querySelector(`#${item.toLowerCase()}`);
                        element?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Contact Info</h4>
            <address className="not-italic space-y-3">
              <p className="text-gray-400">{portfolioData.personal.location}</p>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="text-gray-400 hover:text-white block"
              >
                {portfolioData.personal.email}
              </a>
              <a
                href={`tel:${portfolioData.personal.phone}`}
                className="text-gray-400 hover:text-white block"
              >
                {portfolioData.personal.phone}
              </a>
            </address>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-800"></div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {currentYear} {portfolioData.personal.name}. All rights reserved.
          </p>
          <div className="flex items-center text-gray-500 text-sm">
            <span>Made with</span>
            <Heart size={16} className="mx-2 text-red-500 animate-pulse" />
            <span>and</span>
            <Code size={16} className="mx-2 text-blue-500" />
            <span>by {portfolioData.personal.name}</span>
          </div>
        </div>

        {/* Attribution */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>
            Built with React, Tailwind CSS, Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
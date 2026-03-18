import { motion } from "framer-motion";

const LoadingSpinner = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-6"
        />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          Loading awesome content...
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Please wait a moment.
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
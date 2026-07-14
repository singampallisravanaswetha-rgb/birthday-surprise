import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function LoadingScreen({ onStart }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="text-center"
      >

        <motion.h1
          initial={{ scale: 0.7 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
          className="text-6xl font-bold text-white"
        >
          🎂 Happy Birthday
        </motion.h1>

        <div className="mt-6 text-xl text-pink-300">

          <TypeAnimation
            sequence={[
              "Every beautiful memory begins with a smile ❤️",
              2000,
              "Tonight is all about celebrating YOU ✨",
              2000,
              "I made something special just for you 💖",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />

        </div>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="mt-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-lg"
        >
          🎁 Start the Surprise
        </motion.button>

      </motion.div>

    </div>
  );
}
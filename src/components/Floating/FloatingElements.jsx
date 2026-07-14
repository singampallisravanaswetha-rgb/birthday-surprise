import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";

export default function FloatingElements() {

  const hearts = Array.from({ length: 18 });

  return (
    <>
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="fixed text-pink-400 opacity-40 pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${14 + Math.random() * 20}px`,
          }}
          animate={{
            y: [-20, -120],
            opacity: [0.2, 0.8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 5 + Math.random() * 5,
            delay: Math.random() * 5,
          }}
        >
          <FaHeart />
        </motion.div>
      ))}
    </>
  );
}
import { motion } from "framer-motion";

const stars = Array.from({ length: 180 });

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#09090B]">

      {/* Aurora Glow */}
      <div className="absolute top-[-250px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-pink-500/20 blur-[150px]" />

      <div className="absolute bottom-[-250px] right-[-150px] h-[450px] w-[450px] rounded-full bg-purple-600/20 blur-[150px]" />

      {/* Stars */}
      {stars.map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-[2px] w-[2px] rounded-full bg-white"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 4,
            repeat: Infinity,
          }}
        />
      ))}

    </div>
  );
}